import NodeCache from "node-cache";

const cache = new NodeCache({
    stdTTL: 300,      // 5 minutes
    checkperiod: 320
});

export default cache;