module.exports = {
    routes: [
        {
            method: 'GET',
            path: '/test',
            handler: 'custom-controller.testApi',
        },

        {
            method: 'GET',
            path: '/students/list',
            handler: 'custom-controller.getStudentList',
            config: {
                auth: false
            }
        },
    ]
}