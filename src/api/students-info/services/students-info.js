'use strict';

/**
 * students-info service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::students-info.students-info');
