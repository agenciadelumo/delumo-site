
type TeamShapeProps = {
    type: "shape1" | "shape2";
};

const TeamShape = ({ type }: TeamShapeProps) => {
    const shapes = {
        shape1: (
            <svg width="173" height="124" viewBox="0 0 173 124" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M8 173C13.6667 148.667 41 98.8 105 94C185 88 61 11 216 8"
                    stroke="currentColor"
                    strokeWidth="15"
                />
            </svg>
        ),
        shape2: (
            <svg width="122" height="102" viewBox="0 0 122 102" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M7.00003 126.219C32.9035 88.7291 93.7711 25.303 130.014 71.5137C166.256 117.724 110.67 96.5588 78.346 80.1997C47.6437 58.7487 26.4529 14.1843 187.308 7.5348"
                    stroke="currentColor"
                    strokeWidth="15"
                />
            </svg>
        ),
    };

    return <>{shapes[type]}</>;
};

export default TeamShape;
