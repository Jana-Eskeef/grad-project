import { createStore } from 'vuex'
import auth from './modules/auth'
import team from './modules/team'
import notifications from './modules/notifications'
import projects from './modules/projects'

export default createStore({
    modules: {
        auth,
        team,
        notifications,
        projects
    }
})

