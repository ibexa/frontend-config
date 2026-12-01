const ENV_VARIABLE = 'IBEXA_ENCORE_MINIMIZER_PARALLEL';
// Matched by class name, as Encore may use its own nested copy of these plugins.
const LIMITED_MINIMIZERS = ['TerserPlugin', 'CssMinimizerPlugin'];

const getParallel = () => {
    const value = process.env[ENV_VARIABLE]?.trim();

    if (!value) {
        return null;
    }

    if (!/^\d+$/.test(value)) {
        throw new Error(`Invalid value "${value}" of ${ENV_VARIABLE} environment variable. Expected a non-negative integer.`);
    }

    const workers = Number(value);

    return workers === 0 ? false : workers;
};

// By default minimizers spawn one worker per available CPU (minus one), which can exhaust memory
// on hosts reporting more CPUs than are actually usable (e.g. cloud build containers).
module.exports = (webpackConfig) => {
    const parallel = getParallel();

    if (parallel === null) {
        return;
    }

    (webpackConfig.optimization?.minimizer ?? []).forEach((plugin) => {
        if (LIMITED_MINIMIZERS.includes(plugin?.constructor?.name)) {
            plugin.options.parallel = parallel;
        }
    });
};
