import DefaultTheme from 'vitepress/theme'
import AboutMe from '../../about/AboutMe.vue'
import ProjectGrid from '../../projects/ProjectGrid.vue'
import HomePage from '../../HomePage.vue'
import './custom.css'

export default {
    extends: DefaultTheme,
    enhanceApp({app}) {
        app.component('AboutMe', AboutMe)
        app.component('ProjectGrid', ProjectGrid)
        app.component('HomePage', HomePage)
    },
}