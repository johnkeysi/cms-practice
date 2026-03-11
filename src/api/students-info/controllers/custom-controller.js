'use strict';
//@ts-ignore
const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::students-info.students-info',
    ({strapi}) => ({

        async testApi(ctx) {
            ctx.body = "Hello World"
        },

        async getStudentList(ctx) {
            try {
                const data = await strapi.documents('api::students-info.students-info').findMany();
                ctx.body = data;
            }catch (error) {
                ctx.throw(500, error)
            }
        }
        
}));