/* eslint-disable */

import _ from 'lodash';

export const decimateData = (data, maxPoints, valueKey = 'y') => {
    if (data.length <= maxPoints) {
        return data;
    }
    const decimatedData = [];
    const decimationFactor = Math.ceil(data.length / maxPoints);

    for (let i = 0; i < data.length; i += decimationFactor) {
        const chunk = data.slice(i, i + decimationFactor);
        const minIndex = chunk.reduce(
            (minIndex, point, index, arr) => (_.get(point, valueKey) < _.get(arr[minIndex], valueKey) ? index : minIndex),
            0
        );
        const maxIndex = chunk.reduce(
            (maxIndex, point, index, arr) => (_.get(point, valueKey) > _.get(arr[maxIndex], valueKey) ? index : maxIndex),
            0
        );
        decimatedData.push(chunk[minIndex]);
        decimatedData.push(chunk[maxIndex]);
    }
    return decimatedData;
    // this may loose the sorting order
};

export const graphDataConverter = (data, x, y, keys = null, divide = 1, toFixed = 2, offset = 0, xformatter) => {
    const graphData = data.map(
        (item, i) =>
            item && {
                x: xformatter ? xformatter(item[x]) : item[x],
                y:
                    keys != null
                        ? parseFloat(keys.reduce((a, v) => a[v], data[i]) + offset).toFixed(toFixed) / parseInt(divide)
                        : parseFloat(item[y] + offset) / parseInt(divide),
                toFixed,
                inject: item.inject ? item.inject : false,
            }
    );
    return graphData;
};

export const graphObjectConverter = (name, data) => {
    return [{ name: name, data: data }];
};
