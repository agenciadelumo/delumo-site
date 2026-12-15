import Count from "@/components/common/Count";
import counter_data from "@/data/CunterData";

const home_counters = counter_data.filter((item) => item.page === "home_1");

interface StyleType {
    style?: boolean;
}

const Counter = ({ style }: StyleType) => {
    return (
        <section className={`counter__area fix ${style ? "" : "section-pb-140"}`}>
            <div className="container">
                <div className="counter__item-wrap">
                    <div className="row gutter-y-40 justify-content-center">
                        {home_counters.map((item) => (
                            <div key={item.id} className="col-lg-4 col-md-4 col-6">
                                <div className="counter__item">
                                    <h2 className="count"><span className="counter-number">{item.static ? item.count : <Count number={item.count} />}</span>{item.suffix}</h2>
                                    <p>{item.title}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Counter
