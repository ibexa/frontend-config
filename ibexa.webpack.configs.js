const path = require('path');
const limitMinimizersParallel = require('./src/limitMinimizersParallel');

module.exports = (Encore, configPaths) => configPaths.reduce((configs, configPath) => {
    Encore.reset();

    let loadedConfig = require(path.resolve(configPath));

    if (typeof loadedConfig === 'function') {
        loadedConfig = loadedConfig(Encore);
    }

    if (!Array.isArray(loadedConfig)) {
        loadedConfig = [loadedConfig];
    }

    loadedConfig.forEach(limitMinimizersParallel);

    return [ ...configs, ...loadedConfig ];
}, []);
