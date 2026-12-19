#!/usr/bin/env node
/**
 * 批量下载 markdown 中的远程图片到本地，并把引用替换为相对路径。
 *
 * 用途：语雀（或其他平台）导出的 md 里图片是 cdn.nlark.com 等远程链接，
 *       远程链接存在防盗链/失效风险，网页里可能显示不出图片。
 *       本脚本把它们下载到「同级目录的 images/」并改为 ./images/xxx 引用。
 *
 * 用法：node scripts/download-images.mjs
 *
 * - 扫描 docs/ 下所有 .md（自动排除 .vitepress）
 * - 识别 ![alt](url) 与 <img src="url"> 两种写法
 * - 已下载过的图片会跳过（幂等，可重复运行）
 */

import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, existsSync } from 'node:fs'
import { dirname, join, basename, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const docsDir = join(root, 'docs')

// 递归收集 .md 文件，跳过 .vitepress 目录
function collectMdFiles(dir, out = []) {
    for (const name of readdirSync(dir)) {
        if (name === '.vitepress') continue
        const full = join(dir, name)
        const st = statSync(full)
        if (st.isDirectory()) collectMdFiles(full, out)
        else if (st.isFile() && name.endsWith('.md')) out.push(full)
    }
    return out
}

// 从 URL 提取文件名（去掉 query / hash）
function filenameFromUrl(url) {
    return basename(url.split('?')[0].split('#')[0])
}

// 下载图片（不带 Referer，模拟浏览器直接打开，可绕过防盗链）
async function download(url, destPath) {
    const res = await fetch(url, {
        headers: {
            'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36',
        },
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const type = res.headers.get('content-type') || ''
    if (!type.startsWith('image/')) throw new Error(`非图片类型: ${type}`)
    const buf = Buffer.from(await res.arrayBuffer())
    writeFileSync(destPath, buf)
    return buf.length
}

// 匹配 ![alt](url) 或 <img src="url">
//   分组1/2/3 = ![]() 形式的前缀 / url / 后缀
//   分组4/5/6 = <img> 形式的前缀 / url / 后缀
const IMG_RE = /(!\[[^\]]*\]\()(https?:\/\/[^)\s]+)(\))|(<img[^>]*\bsrc=")(https?:\/\/[^"]+)(")/g

async function processFile(file) {
    const content = readFileSync(file, 'utf8')
    const mdDir = dirname(file)
    const imgDir = join(mdDir, 'images')

    // 按出现顺序收集唯一的远程图片 URL
    const urls = []
    for (const m of content.matchAll(IMG_RE)) {
        const url = m[2] || m[5]
        if (url && !urls.includes(url)) urls.push(url)
    }
    if (urls.length === 0) return

    console.log(`\n[${relative(root, file)}] 发现 ${urls.length} 张图片`)

    // 逐张下载，记录成功项
    const ok = new Set()
    let downloaded = 0
    for (const url of urls) {
        const name = filenameFromUrl(url)
        const dest = join(imgDir, name)
        if (existsSync(dest)) {
            ok.add(url)
            console.log(`  · 已存在，跳过: ${name}`)
            continue
        }
        try {
            mkdirSync(imgDir, {recursive: true})
            const bytes = await download(url, dest)
            ok.add(url)
            downloaded++
            console.log(`  ✓ ${bytes} 字节  ->  ${relative(root, dest)}`)
        } catch (e) {
            console.error(`  ✗ 下载失败: ${url}\n    ${e.message}`)
        }
    }

    // 只替换下载成功的引用
    const next = content.replace(IMG_RE, (match, p1, url1, p2, p3, url2, p4) => {
        const url = url1 || url2
        if (!url || !ok.has(url)) return match
        const name = filenameFromUrl(url)
        return url1 ? `${p1}./images/${name}${p2}` : `${p3}./images/${name}${p4}`
    })

    if (next !== content) {
        writeFileSync(file, next)
        console.log(`  已更新引用为 ./images/... 共 ${ok.size} 张`)
    }
}

async function main() {
    const files = collectMdFiles(docsDir)
    console.log(`扫描到 ${files.length} 个 .md 文件\n`)
    for (const file of files) {
        await processFile(file)
    }
    console.log('\n完成。')
}

main().catch((e) => {
    console.error(e)
    process.exit(1)
})