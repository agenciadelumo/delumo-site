"use client"
import Image from "next/image"
import team_data, { TeamDataType } from "@/data/TeamData"
import Link from "next/link"
import TeamShape from "@/components/common/TeamShape"
import { useMemo, useState } from "react"

import shape_1 from "@/assets/img/team/team_shape.svg"

const Team = () => {

    const members = useMemo(
        () => (team_data as TeamDataType[]).filter((item) => item.page === "home_1"),
        []
    );

    const [activeId, setActiveId] = useState<TeamDataType["id"]>(members[0]?.id);

    return (
        <section className="team__area section-bg section-py-140">
            <div className="container">
                <div className="row">
                    <div className="col-lg-5">
                        <div className="team__content-wrap position-sticky">
                            <div className="section__title mb-20">
                                <span className="sub-title">Profissionais liberais</span>
                                <h2 className="title">Profissional liberal? Chegou a hora de virar PJ</h2>
                            </div>
                            <p>Advogados, médicos, dentistas, psicólogos, engenheiros, programadores e fisioterapeutas podem, conforme a atividade e o faturamento, ter uma tributação mais vantajosa atuando como pessoa jurídica. Simulamos os números, cuidamos da abertura da empresa, do enquadramento tributário e de toda a rotina contábil.</p>
                            <Link href="/servicos/abertura-de-empresas" className="tg-btn">Quero abrir minha empresa
                                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M1 9L9 1M9 1H1M9 1V9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M1 9L9 1M9 1H1M9 1V9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </Link>
                        </div>
                    </div>
                    <div className="col-lg-7">
                        <div className="team__item-wrap">
                            <div className="row gutter-80 gutter-y-40">
                                {members.map((item) => (
                                    <div key={item.id} className="col-sm-6">
                                        <div className={`team__item ${activeId === item.id ? "active" : ""}`} onMouseEnter={() => setActiveId(item.id)} >
                                            <div className="team__thumb">
                                                <Link href={item.link}><Image src={item.thumb} alt={item.alt} /></Link>
                                                <div className="shape">
                                                    <div className="shape">
                                                        <TeamShape type={item.shape} />
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="team__content">
                                                <h2 className="title"><Link href={item.link}>{item.name}</Link></h2>
                                                <span>{item.designation}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="team__shape">
                <Image src={shape_1} alt="" aria-hidden="true" />
            </div>
        </section>
    )
}

export default Team
