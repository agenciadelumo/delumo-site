export const animationCreate = () => {
    if (typeof window !== "undefined") {
        import("sal.js").then((module) => {
            const sal = module.default;

            sal({
                threshold: 0.2,
                once: true,
                root: null
            });
        });
    }
};
