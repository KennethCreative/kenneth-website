/**
 * 歌单元数据（唯一数据源）：AboutPage 歌单列表与 Layout 播放器共用。
 * 加歌只需在此追加一条，并把同名 .mp3 / .lrc 放进 docs/public/music/。
 */
export interface Track {
    title: string
    artist: string
    duration: string
    src: string
    lrc: string
}

export const PLAYLIST: Track[] = [
    {
        title: '茶花开了',
        artist: '王睿卓',
        duration: '3:42',
        src: '/music/王睿卓-茶花开了.mp3',
        lrc: '/music/茶花开了.lrc',
    },
    {
        title: '鸳鸯戏',
        artist: '邓寓君(等什么君) ',
        duration: '3:33',
        src: '/music/邓寓君(等什么君)-鸳鸯戏.mp3',
        lrc: '/music/鸳鸯戏.lrc',
    },
]