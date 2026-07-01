/* ==========================================================================
   BASE DE DATOS DE INFLUENCERS REALES (BuzzMakers Agency 2025)
   ========================================================================== */
const influencers = [
    // Fila 1
    {
        id: "axel",
        name: "Axel Espxnur",
        tagLabel: {
            es: "Motorsport & Petrolhead",
            en: "Motorsport & Petrolhead"
        },
        followers: {
            instagram: 320000,
            tiktok: 240000,
            youtube: 240000
        },
        slogan: {
            es: "Soy un apasionado de los coches, como cualquier otro Petrolhead.",
            en: "I am passionate about cars, just like any other Petrolhead."
        },
        image: "assets/influencers/axel.png",
        logoHtml: `<div class="dossier-logo-wrap">
            <svg class="track-map-svg" viewBox="0 0 100 100" width="80" height="80">
                <!-- Circuito Nürburgring estilizado -->
                <path d="M 50 15 C 60 12, 70 10, 80 18 C 90 25, 88 40, 80 50 C 72 60, 68 55, 65 65 C 60 85, 45 90, 35 85 C 20 80, 15 65, 22 55 C 28 45, 20 40, 25 30 C 30 20, 40 18, 50 15 Z" 
                      fill="none" stroke="#9d4edd" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <div class="logo-title-sub">
                <span class="logo-name-main">AXEL</span>
                <span class="logo-name-sub">ESP X NUR</span>
            </div>
        </div>`,
        socials: {
            instagram: "https://www.instagram.com/axel.espxnur/",
            youtube: "https://www.youtube.com/@AxelEspxnur",
            tiktok: "https://www.tiktok.com/@axel.espxnur"
        },
        secondaryChannel: {
            banner: "assets/Influencers/axel_secundario.jpg",
            slogan: {
                es: "AXEL TIENE UN CANAL SECUNDARIO!",
                en: "AXEL HAS A SECONDARY CHANNEL!"
            },
            title: "AXEL ESP X NUR CHANNEL 2",
            link: "https://www.youtube.com/@Espxnur2",
            subsCount: "+24.000 SUBS"
        },
        stats: {
            instagram: {
                gender: { male: 85.2, female: 14.7 },
                ageGroups: [
                    { label: { es: "De 25 a 34", en: "Ages 25 to 34" }, value: 39.5 },
                    { label: { es: "De 18 a 24", en: "Ages 18 to 24" }, value: 24.3 },
                    { label: { es: "De 35 a 44", en: "Ages 35 to 44" }, value: 22.5 },
                    { label: { es: "De 45 a 54", en: "Ages 45 to 54" }, value: 7.9 }
                ],
                countries: [
                    { name: { es: "España", en: "Spain" }, value: 70.3 },
                    { name: { es: "México", en: "Mexico" }, value: 10.1 },
                    { name: { es: "Argentina", en: "Argentina" }, value: 9.7 }
                ]
            },
            tiktok: {
                gender: { male: 88.0, female: 12.0 },
                ageGroups: [
                    { label: { es: "De 25 a 34", en: "Ages 25 to 34" }, value: 27.9 },
                    { label: { es: "De 18 a 24", en: "Ages 18 to 24" }, value: 23.6 },
                    { label: { es: "De 35 a 44", en: "Ages 35 to 44" }, value: 20.4 },
                    { label: { es: "De 45 a 54", en: "Ages 45 to 54" }, value: 19.7 },
                    { label: { es: "De 55+", en: "Ages 55+" }, value: 8.4 }
                ],
                countries: [
                    { name: { es: "España", en: "Spain" }, value: 73.3 },
                    { name: { es: "Rumanía", en: "Romania" }, value: 12.6 },
                    { name: { es: "México", en: "Mexico" }, value: 5.3 },
                    { name: { es: "Colombia", en: "Colombia" }, value: 2.7 },
                    { name: { es: "Otros", en: "Others" }, value: 2.3 }
                ]
            },
            youtube: {
                gender: { male: 84.4, female: 15.6 },
                ageGroups: [
                    { label: { es: "De 25 a 34", en: "Ages 25 to 34" }, value: 29.1 },
                    { label: { es: "De 35 a 44", en: "Ages 35 to 44" }, value: 27.9 },
                    { label: { es: "De 45 a 54", en: "Ages 45 to 54" }, value: 17.4 },
                    { label: { es: "De 18 a 24", en: "Ages 18 to 24" }, value: 12.8 },
                    { label: { es: "De 55 a 64", en: "Ages 55 to 64" }, value: 7.4 },
                    { label: { es: "De 13 a 17", en: "Ages 13 to 17" }, value: 1.8 }
                ],
                countries: [
                    { name: { es: "España", en: "Spain" }, value: 60.6 },
                    { name: { es: "Argentina", en: "Argentina" }, value: 10.4 },
                    { name: { es: "Venezuela", en: "Venezuela" }, value: 8.5 }
                ]
            }
        }
    },
    {
        id: "cxsound",
        name: "Cristian Cx Sound",
        tagLabel: {
            es: "Pasión por el Motor y Sonido",
            en: "Sound & Motor Enthusiast"
        },
        followers: {
            youtube: 601000,
            instagram: 150000,
            tiktok: 220000
        },
        slogan: {
            es: "Que pasa gente",
            en: "What's up guys"
        },
        image: "assets/influencers/cxsound.png",
        logoHtml: `<div class="dossier-logo-wrap">
            <div class="logo-title-sub flex-row">
                <span class="logo-name-main cx-main">CX</span>
                <span class="logo-name-sub cx-sub">SOUND</span>
            </div>
        </div>`,
        socials: {
            youtube: "https://www.youtube.com/@cxsound",
            tiktok: "https://www.tiktok.com/@cxsound",
            instagram: "https://www.instagram.com/cristiancxsound"
        },
        secondaryChannel: {
            banner: "assets/Influencers/cxsound_secundario.jpg",
            slogan: {
                es: "CX SOUND TIENE UN CANAL SECUNDARIO!",
                en: "CX SOUND HAS A SECONDARY CHANNEL!"
            },
            title: "CX SOUND TUTORIALES",
            link: "https://www.youtube.com/@cxsoundtutoriales3592",
            subsCount: "+45.000 SUBS"
        },
        stats: {
            instagram: {
                gender: { male: 96.6, female: 3.3 },
                ageGroups: [
                    { label: { es: "De 18 a 24", en: "Ages 18 to 24" }, value: 38.9 },
                    { label: { es: "De 25 a 34", en: "Ages 25 to 34" }, value: 33.0 },
                    { label: { es: "De 35 a 44", en: "Ages 35 to 44" }, value: 14.9 },
                    { label: { es: "De 45 a 54", en: "Ages 45 to 54" }, value: 5.6 }
                ],
                countries: [
                    { name: { es: "España", en: "Spain" }, value: 69.9 },
                    { name: { es: "México", en: "Mexico" }, value: 9.7 },
                    { name: { es: "Argentina", en: "Argentina" }, value: 6.1 },
                    { name: { es: "Chile", en: "Chile" }, value: 4.1 }
                ]
            },
            tiktok: {
                gender: { male: 89.0, female: 11.0 },
                ageGroups: [
                    { label: { es: "De 18 a 24", en: "Ages 18 to 24" }, value: 38.0 },
                    { label: { es: "De 25 a 34", en: "Ages 25 to 34" }, value: 34.6 },
                    { label: { es: "De 35 a 44", en: "Ages 35 to 44" }, value: 16.7 },
                    { label: { es: "De 45 a 54", en: "Ages 45 to 54" }, value: 7.7 },
                    { label: { es: "De 55+", en: "Ages 55+" }, value: 3.0 }
                ],
                countries: [
                    { name: { es: "España", en: "Spain" }, value: 57.1 },
                    { name: { es: "Rumanía", en: "Romania" }, value: 12.2 },
                    { name: { es: "Otros", en: "Others" }, value: 9.3 },
                    { name: { es: "México", en: "Mexico" }, value: 4.8 },
                    { name: { es: "Argentina", en: "Argentina" }, value: 4.0 }
                ]
            },
            youtube: {
                gender: { male: 93.4, female: 6.5 },
                ageGroups: [
                    { label: { es: "De 25 a 34", en: "Ages 25 to 34" }, value: 29.9 },
                    { label: { es: "De 35 a 44", en: "Ages 35 to 44" }, value: 21.9 },
                    { label: { es: "De 18 a 24", en: "Ages 18 to 24" }, value: 20.2 },
                    { label: { es: "De 45 a 54", en: "Ages 45 to 54" }, value: 15.4 },
                    { label: { es: "De 55 a 64", en: "Ages 55 to 64" }, value: 7.9 },
                    { label: { es: "De 13 a 17", en: "Ages 13 to 17" }, value: 1.5 }
                ],
                countries: [
                    { name: { es: "España", en: "Spain" }, value: 63.1 },
                    { name: { es: "México", en: "Mexico" }, value: 9.6 },
                    { name: { es: "Argentina", en: "Argentina" }, value: 7.2 }
                ]
            }
        }
    },
    {
        id: "berni",
        name: "Berni del Desguace",
        tagLabel: {
            es: "Mecánica y Restauración",
            en: "Restoration & Mechanics"
        },
        followers: {
            instagram: 370000,
            tiktok: 260000,
            youtube: 90000
        },
        slogan: {
            es: "Especialista en piezas descatalogadas, desguace y mecánica.",
            en: "Specialist in discontinued parts, scrapping, and mechanics."
        },
        image: "assets/influencers/berni.png",
        logoHtml: `<div class="dossier-logo-wrap">
            <div class="logo-title-sub">
                <span class="logo-name-main">BERNI DEL</span>
                <span class="logo-name-sub text-neon-cyan">DESGUACE</span>
            </div>
        </div>`,
        socials: {
            instagram: "https://www.instagram.com/bernideldesguace/",
            tiktok: "https://www.tiktok.com/@bernideldesguace",
            youtube: "https://www.youtube.com/channel/UCJ-ir33Jstq0q2YRNyo4fxA"
        },
        stats: {
            instagram: {
                gender: { male: 89.6, female: 10.4 },
                ageGroups: [
                    { label: { es: "De 18 a 24", en: "Ages 18 to 24" }, value: 30.6 },
                    { label: { es: "De 25 a 34", en: "Ages 25 to 34" }, value: 22.8 },
                    { label: { es: "De 13 a 17", en: "Ages 13 to 17" }, value: 18.2 },
                    { label: { es: "De 35 a 44", en: "Ages 35 to 44" }, value: 12.2 }
                ],
                countries: [
                    { name: { es: "España", en: "Spain" }, value: 47.0 },
                    { name: { es: "México", en: "Mexico" }, value: 14.9 },
                    { name: { es: "Argentina", en: "Argentina" }, value: 14.9 },
                    { name: { es: "Chile", en: "Chile" }, value: 5.6 }
                ]
            },
            tiktok: {
                gender: { male: 80.0, female: 19.0 },
                ageGroups: [
                    { label: { es: "De 18 a 24", en: "Ages 18 to 24" }, value: 44.4 },
                    { label: { es: "De 25 a 34", en: "Ages 25 to 34" }, value: 25.3 },
                    { label: { es: "De 35 a 44", en: "Ages 35 to 44" }, value: 14.5 },
                    { label: { es: "De 45 a 54", en: "Ages 45 to 54" }, value: 9.3 },
                    { label: { es: "De 55+", en: "Ages 55+" }, value: 6.5 }
                ],
                countries: [
                    { name: { es: "España", en: "Spain" }, value: 24.3 },
                    { name: { es: "México", en: "Mexico" }, value: 15.0 },
                    { name: { es: "Argentina", en: "Argentina" }, value: 9.3 },
                    { name: { es: "Chile", en: "Chile" }, value: 7.1 },
                    { name: { es: "Otros", en: "Others" }, value: 18.7 }
                ]
            },
            youtube: {
                gender: { male: 71.5, female: 28.2 },
                ageGroups: [
                    { label: { es: "De 25 a 34", en: "Ages 25 to 34" }, value: 23.8 },
                    { label: { es: "De 35 a 44", en: "Ages 35 to 44" }, value: 22.9 },
                    { label: { es: "De 45 a 54", en: "Ages 45 to 54" }, value: 17.3 },
                    { label: { es: "De 18 a 24", en: "Ages 18 to 24" }, value: 16.5 },
                    { label: { es: "De 55 a 64", en: "Ages 55 to 64" }, value: 10.0 },
                    { label: { es: "De 13 a 17", en: "Ages 13 to 17" }, value: 3.1 },
                    { label: { es: "De otros", en: "Others" }, value: 6.3 }
                ],
                countries: [
                    { name: { es: "España", en: "Spain" }, value: 41.1 },
                    { name: { es: "México", en: "Mexico" }, value: 15.2 },
                    { name: { es: "Argentina", en: "Argentina" }, value: 13.0 },
                    { name: { es: "Chile", en: "Chile" }, value: 4.7 },
                    { name: { es: "Colombia", en: "Colombia" }, value: 3.9 }
                ]
            }
        }
    },
    // Fila 2
    {
        id: "pedroitv",
        name: "Pedro ITV",
        tagLabel: {
            es: "Normativas & Curiosidades ITV",
            en: "Car Regulations & Inspections"
        },
        followers: {
            instagram: 170000,
            tiktok: 180000
        },
        slogan: {
            es: "Todo sobre homologaciones, inspecciones y la normativa de la ITV.",
            en: "All about approvals, inspections, and vehicle test regulations."
        },
        image: "assets/influencers/pedroitv.png",
        logoHtml: `<div class="dossier-logo-wrap">
            <div class="logo-title-sub">
                <span class="logo-name-main">PEDRO</span>
                <span class="logo-name-sub text-neon-cyan">ITV</span>
            </div>
        </div>`,
        socials: {
            tiktok: "https://www.tiktok.com/@la_itv",
            instagram: "https://www.instagram.com/itvdeltiktok/"
        },
        stats: {
            instagram: {
                gender: { male: 93.8, female: 6.2 },
                ageGroups: [
                    { label: { es: "De 25 a 34", en: "Ages 25 to 34" }, value: 38.7 },
                    { label: { es: "De 35 a 44", en: "Ages 35 to 44" }, value: 27.4 },
                    { label: { es: "De 18 a 24", en: "Ages 18 to 24" }, value: 21.6 },
                    { label: { es: "De 45 a 54", en: "Ages 45 to 54" }, value: 8.9 }
                ],
                countries: [
                    { name: { es: "España", en: "Spain" }, value: 72.4 },
                    { name: { es: "México", en: "Mexico" }, value: 8.6 },
                    { name: { es: "Argentina", en: "Argentina" }, value: 7.3 },
                    { name: { es: "Chile", en: "Chile" }, value: 4.8 },
                    { name: { es: "Venezuela", en: "Venezuela" }, value: 3.1 }
                ]
            },
            tiktok: {
                gender: { male: 91.4, female: 8.6 },
                ageGroups: [
                    { label: { es: "De 25 a 34", en: "Ages 25 to 34" }, value: 36.2 },
                    { label: { es: "De 18 a 24", en: "Ages 18 to 24" }, value: 29.5 },
                    { label: { es: "De 35 a 44", en: "Ages 35 to 44" }, value: 22.1 },
                    { label: { es: "De 45 a 54", en: "Ages 45 to 54" }, value: 8.4 }
                ],
                countries: [
                    { name: { es: "España", en: "Spain" }, value: 68.9 },
                    { name: { es: "México", en: "Mexico" }, value: 10.7 },
                    { name: { es: "Argentina", en: "Argentina" }, value: 8.1 },
                    { name: { es: "Chile", en: "Chile" }, value: 5.2 },
                    { name: { es: "Venezuela", en: "Venezuela" }, value: 3.6 }
                ]
            }
        }
    },
    {
        id: "hache",
        name: "El Garaje de Hache",
        tagLabel: {
            es: "Proyectos Custom y Preparaciones",
            en: "Custom Projects & Tuning"
        },
        followers: {
            instagram: 370000,
            tiktok: 330000,
            youtube: 190000
        },
        slogan: {
            es: "Pasión por los proyectos custom y el olor a gasolina.",
            en: "Passion for custom projects and the smell of gasoline."
        },
        image: "assets/influencers/hache.png",
        logoHtml: `<div class="dossier-logo-wrap">
            <div class="logo-title-sub">
                <span class="logo-name-main">EL GARAJE</span>
                <span class="logo-name-sub text-neon-purple">DE HACHE</span>
            </div>
        </div>`,
        socials: {
            instagram: "https://instagram.com/hmudaart",
            tiktok: "https://tiktok.com/@hmudaart",
            youtube: "https://youtube.com/@ElGarajedeHache"
        },
        stats: {
            instagram: {
                gender: { male: 95.1, female: 4.8 },
                ageGroups: [
                    { label: { es: "De 14 a 17", en: "Ages 14 to 17" }, value: 3.1 },
                    { label: { es: "De 18 a 24", en: "Ages 18 to 24" }, value: 21.3 },
                    { label: { es: "De 25 a 34", en: "Ages 25 to 34" }, value: 35.9 },
                    { label: { es: "De 35 a 44", en: "Ages 35 to 44" }, value: 24.5 },
                    { label: { es: "De 45 a 54", en: "Ages 45 to 54" }, value: 11.3 }
                ],
                countries: [
                    { name: { es: "España", en: "Spain" }, value: 44.8 },
                    { name: { es: "Argentina", en: "Argentina" }, value: 6.3 },
                    { name: { es: "Brasil", en: "Brazil" }, value: 6.3 },
                    { name: { es: "México", en: "Mexico" }, value: 5.1 },
                    { name: { es: "Estados Unidos", en: "United States" }, value: 4.6 }
                ]
            },
            tiktok: {
                gender: { male: 93.0, female: 7.0 },
                ageGroups: [
                    { label: { es: "De 18 a 24", en: "Ages 18 to 24" }, value: 38.0 },
                    { label: { es: "De 25 a 34", en: "Ages 25 to 34" }, value: 38.0 },
                    { label: { es: "De 35 a 44", en: "Ages 35 to 44" }, value: 15.0 },
                    { label: { es: "De 45 a 54", en: "Ages 45 to 54" }, value: 7.0 }
                ],
                countries: [
                    { name: { es: "España", en: "Spain" }, value: 52.6 },
                    { name: { es: "México", en: "Mexico" }, value: 24.1 },
                    { name: { es: "Argentina", en: "Argentina" }, value: 6.9 },
                    { name: { es: "Chile", en: "Chile" }, value: 3.9 }
                ]
            },
            youtube: {
                gender: { male: 95.0, female: 5.0 },
                ageGroups: [
                    { label: { es: "De 13 a 17", en: "Ages 13 to 17" }, value: 1.4 },
                    { label: { es: "De 18 a 24", en: "Ages 18 to 24" }, value: 21.3 },
                    { label: { es: "De 25 a 34", en: "Ages 25 to 34" }, value: 29.7 },
                    { label: { es: "De 35 a 44", en: "Ages 35 to 44" }, value: 22.6 },
                    { label: { es: "De 45 a 54", en: "Ages 45 to 54" }, value: 15.0 },
                    { label: { es: "De 55 a 64", en: "Ages 55 to 64" }, value: 7.1 }
                ],
                countries: [
                    { name: { es: "España", en: "Spain" }, value: 80.1 },
                    { name: { es: "México", en: "Mexico" }, value: 5.0 },
                    { name: { es: "Argentina", en: "Argentina" }, value: 4.4 },
                    { name: { es: "Estados Unidos", en: "United States" }, value: 3.3 },
                    { name: { es: "Chile", en: "Chile" }, value: 2.4 }
                ]
            }
        }
    },
    {
        id: "racecup",
        name: "RaceCup",
        tagLabel: {
            es: "Trackdays & Motorsport",
            en: "Trackdays & Motorsport"
        },
        followers: {
            instagram: 125000,
            tiktok: 80000
        },
        slogan: {
            es: "Modificaciones, tandas en circuito y cultura petrolhead.",
            en: "Modifications, track days, and petrolhead culture."
        },
        image: "assets/influencers/racecup.png",
        logoHtml: `<div class="dossier-logo-wrap">
            <div class="logo-title-sub">
                <span class="logo-name-main">RACE</span>
                <span class="logo-name-sub text-neon-purple">CUP</span>
            </div>
        </div>`,
        socials: {
            tiktok: "https://www.tiktok.com/@racecup6p",
            instagram: "https://www.instagram.com/racecup6p/?hl=es"
        },
        stats: {
            instagram: {
                gender: { male: 92.7, female: 7.3 },
                ageGroups: [
                    { label: { es: "De 25 a 34", en: "Ages 25 to 34" }, value: 41.3 },
                    { label: { es: "De 35 a 44", en: "Ages 35 to 44" }, value: 24.8 },
                    { label: { es: "De 18 a 24", en: "Ages 18 to 24" }, value: 22.7 },
                    { label: { es: "De 45 a 54", en: "Ages 45 to 54" }, value: 7.6 }
                ],
                countries: [
                    { name: { es: "España", en: "Spain" }, value: 70.6 },
                    { name: { es: "México", en: "Mexico" }, value: 9.4 },
                    { name: { es: "Argentina", en: "Argentina" }, value: 8.2 },
                    { name: { es: "Chile", en: "Chile" }, value: 4.9 },
                    { name: { es: "Venezuela", en: "Venezuela" }, value: 2.8 }
                ]
            },
            tiktok: {
                gender: { male: 90.6, female: 9.4 },
                ageGroups: [
                    { label: { es: "De 25 a 34", en: "Ages 25 to 34" }, value: 37.5 },
                    { label: { es: "De 18 a 24", en: "Ages 18 to 24" }, value: 31.8 },
                    { label: { es: "De 35 a 44", en: "Ages 35 to 44" }, value: 19.6 },
                    { label: { es: "De 45 a 54", en: "Ages 45 to 54" }, value: 7.2 }
                ],
                countries: [
                    { name: { es: "España", en: "Spain" }, value: 64.8 },
                    { name: { es: "México", en: "Mexico" }, value: 12.6 },
                    { name: { es: "Argentina", en: "Argentina" }, value: 9.7 },
                    { name: { es: "Chile", en: "Chile" }, value: 5.1 },
                    { name: { es: "Venezuela", en: "Venezuela" }, value: 3.4 }
                ]
            }
        }
    },
    // Fila 3
    {
        id: "manucanizares",
        name: "Manu Cañizares",
        tagLabel: {
            es: "Mecánica y Competición",
            en: "Mechanics & Motorsport"
        },
        followers: {
            instagram: 175000,
            tiktok: 35000
        },
        slogan: {
            es: "Mecánica de circuito, proyectos y el rugir de los motores.",
            en: "Track mechanics, projects, and the roar of engines."
        },
        image: "assets/influencers/manucanizares.png",
        logoHtml: `<div class="dossier-logo-wrap">
            <div class="logo-title-sub">
                <span class="logo-name-main">MANU</span>
                <span class="logo-name-sub text-neon-cyan">CAÑIZARES</span>
            </div>
        </div>`,
        socials: {
            tiktok: "https://www.tiktok.com/@manucanizarest",
            instagram: "https://www.instagram.com/manucanizarest/"
        },
        stats: {
            instagram: {
                gender: { male: 94.6, female: 5.4 },
                ageGroups: [
                    { label: { es: "De 25 a 34", en: "Ages 25 to 34" }, value: 40.6 },
                    { label: { es: "De 35 a 44", en: "Ages 35 to 44" }, value: 26.9 },
                    { label: { es: "De 18 a 24", en: "Ages 18 to 24" }, value: 20.8 },
                    { label: { es: "De 45 a 54", en: "Ages 45 to 54" }, value: 8.3 }
                ],
                countries: [
                    { name: { es: "España", en: "Spain" }, value: 69.7 },
                    { name: { es: "México", en: "Mexico" }, value: 10.2 },
                    { name: { es: "Argentina", en: "Argentina" }, value: 7.8 },
                    { name: { es: "Chile", en: "Chile" }, value: 5.4 },
                    { name: { es: "Venezuela", en: "Venezuela" }, value: 3.2 }
                ]
            },
            tiktok: {
                gender: { male: 91.9, female: 8.1 },
                ageGroups: [
                    { label: { es: "De 25 a 34", en: "Ages 25 to 34" }, value: 35.9 },
                    { label: { es: "De 18 a 24", en: "Ages 18 to 24" }, value: 30.7 },
                    { label: { es: "De 35 a 44", en: "Ages 35 to 44" }, value: 21.4 },
                    { label: { es: "De 45 a 54", en: "Ages 45 to 54" }, value: 8.1 }
                ],
                countries: [
                    { name: { es: "España", en: "Spain" }, value: 66.3 },
                    { name: { es: "México", en: "Mexico" }, value: 11.8 },
                    { name: { es: "Argentina", en: "Argentina" }, value: 8.9 },
                    { name: { es: "Chile", en: "Chile" }, value: 5.6 },
                    { name: { es: "Venezuela", en: "Venezuela" }, value: 3.5 }
                ]
            }
        }
    },
    {
        id: "csconde",
        name: "CS Conde Motor",
        tagLabel: {
            es: "Análisis y Pruebas a Fondo",
            en: "Detailed Car Reviews"
        },
        followers: {
            youtube: 425000
        },
        slogan: {
            es: "Análisis técnico y pruebas de conducción sin filtros.",
            en: "Technical analysis and unfiltered test drives."
        },
        image: "assets/influencers/csconde.png",
        logoHtml: `<div class="dossier-logo-wrap">
            <div class="logo-title-sub">
                <span class="logo-name-main">CSCONDE</span>
                <span class="logo-name-sub text-neon-purple">MOTOR</span>
            </div>
        </div>`,
        socials: {
            youtube: "https://www.youtube.com/@CSCondeMotor"
        },
        stats: {
            youtube: {
                gender: { male: 89.0, female: 11.0 },
                ageGroups: [
                    { label: { es: "De 35 a 44", en: "Ages 35 to 44" }, value: 29.7 },
                    { label: { es: "De 45 a 54", en: "Ages 45 to 54" }, value: 22.6 },
                    { label: { es: "De 25 a 34", en: "Ages 25 to 34" }, value: 21.3 },
                    { label: { es: "De 55 a 64", en: "Ages 55 to 64" }, value: 10.0 },
                    { label: { es: "De 18 a 24", en: "Ages 18 to 24" }, value: 7.1 },
                    { label: { es: "De 13 a 17", en: "Ages 13 to 17" }, value: 1.4 }
                ],
                countries: [
                    { name: { es: "España", en: "Spain" }, value: 63.1 },
                    { name: { es: "Argentina", en: "Argentina" }, value: 9.6 },
                    { name: { es: "México", en: "Mexico" }, value: 7.2 },
                    { name: { es: "Estados Unidos", en: "United States" }, value: 3.7 }
                ]
            }
        }
    },
    {
        id: "vico",
        name: "Vico Projects",
        tagLabel: {
            es: "Preparador y Creador de Proyectos",
            en: "Motorsport Builder"
        },
        followers: {
            instagram: 190000,
            tiktok: 115000
        },
        slogan: {
            es: "Diseño, ingeniería y restauración de vehículos.",
            en: "Design, engineering, and vehicle restoration."
        },
        image: "assets/influencers/vico.png",
        logoHtml: `<div class="dossier-logo-wrap">
            <div class="logo-title-sub">
                <span class="logo-name-main">VICO</span>
                <span class="logo-name-sub text-neon-cyan">PROJECTS</span>
            </div>
        </div>`,
        socials: {
            tiktok: "https://www.tiktok.com/@vicoprojects",
            instagram: "https://www.instagram.com/vicoprojects/"
        },
        stats: {
            instagram: {
                gender: { male: 98.2, female: 1.8 },
                ageGroups: [
                    { label: { es: "De 25 a 34", en: "Ages 25 to 34" }, value: 36.8 },
                    { label: { es: "De 35 a 44", en: "Ages 35 to 44" }, value: 28.3 },
                    { label: { es: "De 18 a 24", en: "Ages 18 to 24" }, value: 15.0 },
                    { label: { es: "De 45 a 54", en: "Ages 45 to 54" }, value: 14.1 }
                ],
                countries: [
                    { name: { es: "España", en: "Spain" }, value: 82.7 },
                    { name: { es: "Argentina", en: "Argentina" }, value: 4.0 },
                    { name: { es: "Chile", en: "Chile" }, value: 3.2 },
                    { name: { es: "México", en: "Mexico" }, value: 1.3 }
                ]
            },
            tiktok: {
                gender: { male: 82.3, female: 17.7 },
                ageGroups: [
                    { label: { es: "De 25 a 34", en: "Ages 25 to 34" }, value: 32.2 },
                    { label: { es: "De 18 a 24", en: "Ages 18 to 24" }, value: 27.5 },
                    { label: { es: "De 35 a 44", en: "Ages 35 to 44" }, value: 21.8 },
                    { label: { es: "De 45 a 54", en: "Ages 45 to 54" }, value: 14.1 },
                    { label: { es: "De 55+", en: "Ages 55+" }, value: 4.4 }
                ],
                countries: [
                    { name: { es: "España", en: "Spain" }, value: 88.0 },
                    { name: { es: "Francia", en: "France" }, value: 1.1 },
                    { name: { es: "Estados Unidos", en: "United States" }, value: 0.7 },
                    { name: { es: "Italia", en: "Italy" }, value: 0.7 }
                ]
            }
        }
    },
    // Fila 4
    {
        id: "lekumotorsport",
        name: "Motor Leku Sports",
        tagLabel: {
            es: "Restauración & Drifting",
            en: "Restoration & Drifting"
        },
        followers: {
            instagram: 50000,
            tiktok: 290000
        },
        slogan: {
            es: "Pasión por los swaps, el drifting y la reconstrucción de vehículos legendarios.",
            en: "Passion for swaps, drifting, and rebuilding legendary vehicles."
        },
        image: "assets/influencers/lekumotorsport.png",
        logoHtml: `<div class="dossier-logo-wrap">
            <div class="logo-title-sub">
                <span class="logo-name-main">MOTOR LEKU</span>
                <span class="logo-name-sub text-neon-cyan">SPORTS</span>
            </div>
        </div>`,
        socials: {
            instagram: "https://www.instagram.com/motorlekusports/",
            tiktok: "https://www.tiktok.com/@motorlekusports"
        },
        stats: {
            instagram: {
                gender: { male: 95.7, female: 4.3 },
                ageGroups: [
                    { label: { es: "De 25 a 34", en: "Ages 25 to 34" }, value: 39.4 },
                    { label: { es: "De 35 a 44", en: "Ages 35 to 44" }, value: 28.1 },
                    { label: { es: "De 18 a 24", en: "Ages 18 to 24" }, value: 19.6 },
                    { label: { es: "De 45 a 54", en: "Ages 45 to 54" }, value: 9.5 }
                ],
                countries: [
                    { name: { es: "España", en: "Spain" }, value: 71.8 },
                    { name: { es: "México", en: "Mexico" }, value: 8.9 },
                    { name: { es: "Argentina", en: "Argentina" }, value: 7.5 },
                    { name: { es: "Chile", en: "Chile" }, value: 5.0 },
                    { name: { es: "Venezuela", en: "Venezuela" }, value: 2.9 }
                ]
            },
            tiktok: {
                gender: { male: 90.8, female: 9.2 },
                ageGroups: [
                    { label: { es: "De 25 a 34", en: "Ages 25 to 34" }, value: 34.6 },
                    { label: { es: "De 18 a 24", en: "Ages 18 to 24" }, value: 32.4 },
                    { label: { es: "De 35 a 44", en: "Ages 35 to 44" }, value: 20.3 },
                    { label: { es: "De 45 a 54", en: "Ages 45 to 54" }, value: 8.6 }
                ],
                countries: [
                    { name: { es: "España", en: "Spain" }, value: 63.9 },
                    { name: { es: "México", en: "Mexico" }, value: 13.1 },
                    { name: { es: "Argentina", en: "Argentina" }, value: 9.4 },
                    { name: { es: "Chile", en: "Chile" }, value: 5.7 },
                    { name: { es: "Venezuela", en: "Venezuela" }, value: 3.8 }
                ]
            }
        }
    },
    {
        id: "gabi",
        name: "Gabi CMCT",
        tagLabel: {
            es: "Reseñas y Entusiasta de Coches",
            en: "Car Enthusiast & Reviewer"
        },
        followers: {
            instagram: 335000,
            tiktok: 225000
        },
        slogan: {
            es: "Soy un friki de los coches, igual que tú.",
            en: "I am a car geek, just like you."
        },
        image: "assets/influencers/gabi.png",
        logoHtml: `<div class="dossier-logo-wrap">
            <div class="logo-title-sub">
                <span class="logo-name-main">GABI</span>
                <span class="logo-name-sub text-neon-cyan">CMCT</span>
            </div>
        </div>`,
        socials: {
            instagram: "https://www.instagram.com/gabicmct/",
            tiktok: "https://www.tiktok.com/@gabicmct"
        },
        stats: {
            instagram: {
                gender: { male: 96.4, female: 3.5 },
                ageGroups: [
                    { label: { es: "De 18 a 24", en: "Ages 18 to 24" }, value: 47.4 },
                    { label: { es: "De 25 a 34", en: "Ages 25 to 34" }, value: 23.3 },
                    { label: { es: "De 14 a 17", en: "Ages 14 to 17" }, value: 18.2 },
                    { label: { es: "De 35 a 44", en: "Ages 35 to 44" }, value: 6.4 }
                ],
                countries: [
                    { name: { es: "España", en: "Spain" }, value: 46.7 },
                    { name: { es: "México", en: "Mexico" }, value: 22.9 },
                    { name: { es: "Argentina", en: "Argentina" }, value: 14.3 },
                    { name: { es: "Chile", en: "Chile" }, value: 6.7 }
                ]
            },
            tiktok: {
                gender: { male: 96.6, female: 3.3 },
                ageGroups: [
                    { label: { es: "De 25 a 34", en: "Ages 25 to 34" }, value: 30.5 },
                    { label: { es: "De 18 a 24", en: "Ages 18 to 24" }, value: 24.4 },
                    { label: { es: "De 35 a 44", en: "Ages 35 to 44" }, value: 19.8 },
                    { label: { es: "De 45 a 54", en: "Ages 45 to 54" }, value: 12.4 },
                    { label: { es: "De 55 a 64", en: "Ages 55 to 64" }, value: 5.2 },
                    { label: { es: "De otros", en: "Others" }, value: 2.0 }
                ],
                countries: [
                    { name: { es: "España", en: "Spain" }, value: 60.6 },
                    { name: { es: "Argentina", en: "Argentina" }, value: 10.4 },
                    { name: { es: "Venezuela", en: "Venezuela" }, value: 8.5 }
                ]
            }
        }
    },
    {
        id: "paudrift",
        name: "Pau Drift",
        tagLabel: {
            es: "Control & Derrape Preciso",
            en: "Drifting & Precision Driving"
        },
        followers: {
            instagram: 135000,
            tiktok: 110000,
            youtube: 25000
        },
        slogan: {
            es: "Quemando goma de lado a lado y controlando el derrape extremo.",
            en: "Burning rubber sideways and mastering the extreme drift."
        },
        image: "assets/influencers/paudrift.png",
        logoHtml: `<div class="dossier-logo-wrap">
            <div class="logo-title-sub">
                <span class="logo-name-main">PAU</span>
                <span class="logo-name-sub text-neon-purple">DRIFT</span>
            </div>
        </div>`,
        socials: {
            tiktok: "https://www.tiktok.com/@pau.drift",
            instagram: "https://www.instagram.com/pau.drift",
            youtube: "https://www.youtube.com/@paudrift/shorts"
        },
        stats: {
            instagram: {
                gender: { male: 63.4, female: 36.6 },
                ageGroups: [
                    { label: { es: "De 18 a 24", en: "Ages 18 to 24" }, value: 39.8 },
                    { label: { es: "De 25 a 34", en: "Ages 25 to 34" }, value: 31.6 },
                    { label: { es: "De 35 a 44", en: "Ages 35 to 44" }, value: 16.9 },
                    { label: { es: "De 45 a 54", en: "Ages 45 to 54" }, value: 7.4 }
                ],
                countries: [
                    { name: { es: "España", en: "Spain" }, value: 67.5 },
                    { name: { es: "México", en: "Mexico" }, value: 12.1 },
                    { name: { es: "Argentina", en: "Argentina" }, value: 8.8 },
                    { name: { es: "Chile", en: "Chile" }, value: 5.3 },
                    { name: { es: "Venezuela", en: "Venezuela" }, value: 3.1 }
                ]
            },
            tiktok: {
                gender: { male: 62.1, female: 37.9 },
                ageGroups: [
                    { label: { es: "De 18 a 24", en: "Ages 18 to 24" }, value: 45.2 },
                    { label: { es: "De 25 a 34", en: "Ages 25 to 34" }, value: 29.7 },
                    { label: { es: "De 35 a 44", en: "Ages 35 to 44" }, value: 13.5 },
                    { label: { es: "De 45 a 54", en: "Ages 45 to 54" }, value: 6.2 }
                ],
                countries: [
                    { name: { es: "España", en: "Spain" }, value: 61.8 },
                    { name: { es: "México", en: "Mexico" }, value: 14.6 },
                    { name: { es: "Argentina", en: "Argentina" }, value: 9.9 },
                    { name: { es: "Chile", en: "Chile" }, value: 5.8 },
                    { name: { es: "Venezuela", en: "Venezuela" }, value: 3.7 }
                ]
            },
            youtube: {
                gender: { male: 64.8, female: 35.2 },
                ageGroups: [
                    { label: { es: "De 18 a 24", en: "Ages 18 to 24" }, value: 36.7 },
                    { label: { es: "De 25 a 34", en: "Ages 25 to 34" }, value: 34.2 },
                    { label: { es: "De 35 a 44", en: "Ages 35 to 44" }, value: 17.8 },
                    { label: { es: "De 45 a 54", en: "Ages 45 to 54" }, value: 7.9 },
                    { label: { es: "De 55 a 64", en: "Ages 55 to 64" }, value: 3.4 }
                ],
                countries: [
                    { name: { es: "España", en: "Spain" }, value: 70.2 },
                    { name: { es: "México", en: "Mexico" }, value: 9.7 },
                    { name: { es: "Argentina", en: "Argentina" }, value: 7.6 },
                    { name: { es: "Chile", en: "Chile" }, value: 4.8 },
                    { name: { es: "Venezuela", en: "Venezuela" }, value: 3.0 }
                ]
            }
        }
    }
];/* ==========================================================================
   DICCIONARIO DE TRADUCCIONES (ESPAÑOL / INGLÉS)
   ========================================================================== */
const dictionary = {
    // Navbar
    "nav-home": { es: "Inicio", en: "Home" },
    "nav-about": { es: "Sobre Nosotros", en: "About Us" },
    "nav-roster": { es: "Influencers", en: "Influencers" },
    "nav-contact": { es: "Contacto", en: "Contact" },
    
    // Hero
    "hero-btn-primary": { es: "Explorar Roster", en: "Explore Roster" },
    "hero-btn-secondary": { es: "Unirse a la Agencia", en: "Join the Agency" },
    "dossier-tagline": { 
        es: "La Agencia N#1 en la Industria de Automoción", 
        en: "The #1 Agency in the Automotive Industry" 
    },
    
    // About / What is
    "box-desc": { 
        es: "El Hub de Talento N#1 de la Industria del Motor", 
        en: "The #1 Motor Industry Talent Hub" 
    },
    "about-title": { 
        es: "¿QUÉ ES... <br><span class=\"text-neon-purple\">BUZZMAKERS?</span>", 
        en: "WHAT IS... <br><span class=\"text-neon-purple\">BUZZMAKERS?</span>" 
    },
    "about-large-text": { 
        es: "Somos la agencia <strong>número uno</strong> de representación de influencers del mundo del motor de habla hispana. La <strong>número uno</strong>.", 
        en: "We are the <strong>number one</strong> representation agency for motor influencers in the Spanish-speaking world. The <strong>number one</strong>." 
    },
    "about-body-text-1": { 
        es: "BuzzMakers Agency es tu partner especializado en el universo de la automoción. Combinamos estrategias de vanguardia con un profundo entendimiento de la cultura automotriz, asegurando que cada campaña resuene con la audiencia exacta.", 
        en: "BuzzMakers Agency is your specialized partner in the automotive world. We combine cutting-edge strategies with a deep understanding of automotive culture, ensuring every campaign resonates with the right audience." 
    },
    "about-body-text-2": { 
        es: "Al aprovechar nuestra red exclusiva de influencers del motor (que abarca desde mecánicos expertos y restauradores hasta pilotos y especialistas en off-road) ofrecemos soluciones de marketing que disparan la notoriedad de marca y fidelizan al cliente.", 
        en: "By leveraging our exclusive network of motor influencers—ranging from expert mechanics and restorers to racers and off-road specialists—we deliver marketing solutions that spark brand awareness and foster customer loyalty." 
    },
    
    // Stats
    "stat-years": { es: "Años", en: "Years" },
    "stat-label-1": { es: "Liderando el Asfalto Digital", en: "Leading the Digital Asphalt" },
    "stat-label-2": { es: "Campañas del Motor Exitosas", en: "Successful Motor Campaigns" },
    "stat-label-3": { es: "Marcas Colaboradoras", en: "Partner Brands" },
    
    // About Cards
    "about-card-title-1": { es: "Representación Eficiente", en: "Efficient Representation" },
    "about-card-desc-1": { 
        es: "Nos encargamos de contratos, logística y analíticas. El creador se enfoca en revolucionar su contenido, y las marcas obtienen informes sin fricciones.", 
        en: "We handle contracts, logistics, and analytics. Creators focus on revolutionizing their content, and brands receive frictionless reports." 
    },
    "about-card-title-2": { es: "Marketing Estratégico", en: "Strategic Marketing" },
    "about-card-desc-2": { 
        es: "No colaboramos con cualquiera. Seleccionamos creadores que encajan 100% con los códigos del motor, creando integraciones orgánicas y efectivas.", 
        en: "We don't collaborate with just anyone. We select creators who fit 100% with motor codes, creating organic and effective partnerships." 
    },
    "about-card-title-3": { es: "Red de Automoción", en: "Automotive Network" },
    "about-card-desc-3": { 
        es: "Contamos con contactos en circuitos privados de carreras, los talleres de tuning más prestigiosos y marcas líderes de recambios y herramientas.", 
        en: "We have contacts in private racetracks, the most prestigious tuning workshops, and leading brands of spare parts and tools." 
    },
    
    // Roster Section
    "roster-title": { 
        es: "EL ROSTER <span class=\"text-neon-purple\">OFICIAL DE CREADORES</span>", 
        en: "THE OFFICIAL <span class=\"text-neon-purple\">CREATORS ROSTER</span>" 
    },
    "roster-subtitle": { 
        es: "Haz clic en cualquier tarjeta para abrir su dossier de estadísticas interactivo y completo.", 
        en: "Click on any card to open their interactive and complete statistics dossier." 
    },
    
    // Sponsors Section
    "sponsors-title": {
        es: "Sponsors Oficiales",
        en: "Official Sponsors"
    },
    "brands-worked-title": {
        es: "Marcas que confían en nosotros",
        en: "Brands that trust us"
    },
    "dgt-support-title": {
        es: "Apoyo Institucional",
        en: "Institutional Support"
    },
    "dgt-support-desc": {
        es: "Dirección General de Tráfico",
        en: "General Directorate of Traffic"
    },
    "hire-btn-text": {
        es: "CONTRATAR A",
        en: "BOOK"
    },
    "contact-email-label": {
        es: "Email de Contacto",
        en: "Contact Email"
    },
    
    // Contact Section
    "contact-title": { 
        es: "ACELERA <br>TU <span class=\"text-neon-purple\">MARKETING</span>", 
        en: "REV UP <br>YOUR <span class=\"text-neon-purple\">MARKETING</span>" 
    },
    "contact-intro": { 
        es: "Escríbenos para diseñar una campaña a medida con nuestros influencers o para unirte a nuestro roster exclusivo.", 
        en: "Write to us to design a custom campaign with our influencers or to join our exclusive roster." 
    },
    "contact-label-1": { es: "Envíanos un correo", en: "Email Us" },
    "contact-label-2": { es: "Llámanos", en: "Call Us" },
    
    // Form Inputs
    "form-name-label": { es: "Nombre / Empresa", en: "Name / Company" },
    "form-name-placeholder": { es: "Tu nombre o empresa", en: "Your name or company" },
    "form-email-label": { es: "Correo Electrónico", en: "Email Address" },
    "form-email-placeholder": { es: "tu@email.com", en: "you@email.com" },
    "form-type-label": { es: "¿Quién eres?", en: "Who are you?" },
    "form-opt-brand": { es: "Soy una marca interesada en patrocinio", en: "I am a brand interested in sponsorship" },
    "form-opt-inf": { es: "Soy un creador de contenido del motor", en: "I am a motor content creator" },
    "form-opt-other": { es: "Otro asunto", en: "Other inquiry" },
    "form-msg-label": { es: "Mensaje", en: "Message" },
    "form-msg-placeholder": { es: "Cuéntanos un poco sobre tu marca o canal...", en: "Tell us a bit about your brand or channel..." },
    "form-submit": { es: "Enviar Mensaje", en: "Send Message" },
    "form-status-sending": { es: "Enviando mensaje...", en: "Sending message..." },
    "form-status-success": { 
        es: "¡Gracias! Tu mensaje ha sido enviado con éxito.", 
        en: "Thank you! Your message has been sent successfully." 
    }
};

let currentLang = localStorage.getItem("buzz_lang") || "es";

/* ==========================================================================
   INICIALIZACIÓN Y EVENTOS
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
    applyLanguage(currentLang);
    renderRoster(influencers);
    setupLanguageSelector();
    setupHeaderScroll();
    setupMobileMenu();
    setupContactForm();
    setupScrollReveal();
    setupHeroVideo();
    setupHashNavigation();
});

/* ==========================================================================
   SISTEMA DE TRADUCCIÓN (I18N)
   ========================================================================== */
function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("buzz_lang", lang);
    
    const elements = document.querySelectorAll("[data-i18n]");
    elements.forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (dictionary[key]) {
            el.innerHTML = dictionary[key][lang];
        }
    });
    
    const inputs = document.querySelectorAll("[data-i18n-placeholder]");
    inputs.forEach(input => {
        const key = input.getAttribute("data-i18n-placeholder");
        if (dictionary[key]) {
            input.setAttribute("placeholder", dictionary[key][lang]);
        }
    });
}

function setupLanguageSelector() {
    const btnEs = document.getElementById("btn-lang-es");
    const btnEn = document.getElementById("btn-lang-en");
    
    if (!btnEs || !btnEn) return;
    
    if (currentLang === "es") {
        btnEs.classList.add("active");
        btnEn.classList.remove("active");
    } else {
        btnEn.classList.add("active");
        btnEs.classList.remove("active");
    }
    
    btnEs.addEventListener("click", () => {
        if (currentLang !== "es") {
            btnEs.classList.add("active");
            btnEn.classList.remove("active");
            applyLanguage("es");
            renderRoster(influencers);
        }
    });
    
    btnEn.addEventListener("click", () => {
        if (currentLang !== "en") {
            btnEn.classList.add("active");
            btnEs.classList.remove("active");
            applyLanguage("en");
            renderRoster(influencers);
        }
    });
}

/* ==========================================================================
   AUXILIARES DE CÁLCULO Y FORMATO
   ========================================================================== */
function getInfluencerTotalFollowers(inf) {
    let sum = 0;
    if (inf.followers) {
        if (inf.followers.instagram) sum += inf.followers.instagram;
        if (inf.followers.tiktok) sum += inf.followers.tiktok;
        if (inf.followers.youtube) sum += inf.followers.youtube;
        if (inf.followers.twitch) sum += inf.followers.twitch;
    }
    return sum;
}

function formatFollowersCount(totalValue, lang) {
    const rounded = Math.floor(totalValue / 1000) * 1000;
    const formattedNum = rounded.toLocaleString(lang === "es" ? "es-ES" : "en-US");
    return `+ de ${formattedNum} followers`;
}

function formatSocialFollowers(val, lang) {
    return "+" + val.toLocaleString(lang === "es" ? "es-ES" : "en-US");
}

function getFormattedDateRange(lang) {
    const today = new Date();
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(today.getDate() - 30);
    
    if (lang === "es") {
        const monthsEs = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
        const startStr = thirtyDaysAgo.getDate() + " de " + monthsEs[thirtyDaysAgo.getMonth()];
        const endStr = today.getDate() + " de " + monthsEs[today.getMonth()] + " de " + today.getFullYear();
        return "Estadísticas del " + startStr + " al " + endStr;
    } else {
        const monthsEn = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        const startStr = monthsEn[thirtyDaysAgo.getMonth()] + " " + thirtyDaysAgo.getDate();
        const endStr = monthsEn[today.getMonth()] + " " + today.getDate() + ", " + today.getFullYear();
        return "Statistics from " + startStr + " to " + endStr;
    }
}

/* ==========================================================================
   LÓGICA DEL ROSTER (RENDER & CLICK DEDICADO)
   ========================================================================== */
function renderRoster(list) {
    const grid = document.getElementById("roster-grid");
    if (!grid) return;
    grid.innerHTML = "";
    
    list.forEach(inf => {
        const card = document.createElement("div");
        card.className = `influencer-card glass-card scroll-reveal-card revealed`;
        
        let socialsHtml = "";
        if (inf.socials.youtube) socialsHtml += `<span class="social-icon-dot text-red"><svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor"><path d="M8.051 1.999h.089c.822.003 4.987.033 6.11.335a2.01 2.01 0 0 1 1.415 1.42c.101.38.172.883.22 1.402l.01.104.022.26.008.104c.065.914.073 1.77.074 1.957v.075c-.001.194-.01 1.108-.082 2.06l-.008.105-.009.104c-.05.572-.124 1.14-.235 1.558a2.007 2.007 0 0 1-1.415 1.42c-1.16.312-5.569.334-6.18.335h-.142c-.309 0-1.587-.006-2.927-.052l-.17-.006-.087-.004-.171-.007-.171-.007c-1.11-.049-2.167-.128-2.654-.26a2.007 2.007 0 0 1-1.415-1.419c-.111-.417-.185-.986-.235-1.558L.09 9.82l-.008-.104A31.4 31.4 0 0 1 0 7.68v-.123c.002-.215.01-.958.064-1.778l.007-.103.003-.052.008-.104.022-.26.01-.104c.048-.519.119-1.023.22-1.402a2.007 2.007 0 0 1 1.415-1.42c.487-.13 1.544-.21 2.654-.26l.17-.007.172-.006.086-.003.171-.007A30.4 30.4 0 0 1 8.05 1.999zM6.157 4.904v6.08l5.213-3.04L6.157 4.904z"/></svg></span>`;
        if (inf.socials.instagram) socialsHtml += `<span class="social-icon-dot text-pink"><svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor"><path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.917 3.917 0 0 0-1.417.923A3.927 3.927 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.916 3.916 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.444-.048-3.298c-.04-.851-.175-1.433-.372-1.941a3.926 3.926 0 0 0-.923-1.417A3.911 3.911 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0H8zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599.28.28.453.546.598.92.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.47 2.47 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.478 2.478 0 0 1-.92-.598 2.48 2.48 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233 0-2.136.008-2.388.046-3.231.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92.28-.28.546-.453.92-.598.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045v.002zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92zm-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217zm0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334z"/></svg></span>`;
        if (inf.socials.tiktok) socialsHtml += `<span class="social-icon-dot text-white"><svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor"><path d="M9 0h1.98c.144.715.54 1.617 1.235 2.512C12.895 3.389 13.797 4 15 4v2c-1.753 0-3.07-.814-4-1.829V11a5 5 0 1 1-5-5v2a3 3 0 1 0 3 3V0Z"/></svg></span>`;
        if (inf.socials.twitch) socialsHtml += `<span class="social-icon-dot text-purple"><svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor"><path d="M3.857 0 1 2.857v10.286h3.429V16l2.857-2.857H9.57L14.714 8V0H3.857zm9.714 7.429-2.285 2.285H9l-2 2v-2H4.429V1.143h9.142v6.286z"/><path d="M11.857 3.143h-1.143V6.29h1.143V3.143zm-2.286 0H8.428V6.29h1.143V3.143z"/></svg></span>`;
        
        const hintText = currentLang === "es" ? "Ver Estadísticas →" : "View Statistics →";
        
        // Sumar y formatear seguidores acumulados
        const totalSum = getInfluencerTotalFollowers(inf);
        const statsSummary = formatFollowersCount(totalSum, currentLang);
        
        card.innerHTML = `
            <div class="influencer-image-container">
                <img class="influencer-image" src="${inf.image}" alt="${inf.name}" loading="lazy">
            </div>
            <!-- Ponemos la suma total de seguidores en el cuadro morado superior -->
            <span class="card-tag">${statsSummary}</span>
            <div class="influencer-info">
                <h3 class="influencer-name">${inf.name}</h3>
                <div class="card-social-dots">${socialsHtml}</div>
                <div class="view-dossier-hint">${hintText}</div>
            </div>
        `;
        
        card.addEventListener("click", () => {
            openDossier(inf);
        });
        
        grid.appendChild(card);
    });
}

const influencerEmails = {
    axel: "axel@buzzmakers-agency.com",
    cxsound: "cxsound@buzzmakers-agency.com",
    berni: "berni@buzzmakers-agency.com",
    hache: "hache@buzzmakers-agency.com",
    pedroitv: "pedroitv@buzzmakers-agency.com",
    racecup: "racecup@buzzmakers-agency.com",
    manucanizares: "manu@buzzmakers-agency.com",
    csconde: "javi@buzzmakers-agency.com",
    vico: "vico@buzzmakers-agency.com",
    lekumotorsport: "javi@buzzmakers-agency.com",
    gabi: "javi@buzzmakers-agency.com",
    paudrift: "javi@buzzmakers-agency.com"
};

/* ==========================================================================
   DOSSIER DETALLADO INTERACTIVO (DEDICADO)
   ========================================================================== */
function openDossier(inf) {
    // Update hash to match this influencer's ID
    if (window.location.hash !== '#' + inf.id) {
        history.pushState(null, null, '#' + inf.id);
    }

    const dossierModal = document.createElement("div");
    dossierModal.className = "dossier-modal-overlay";
    dossierModal.id = "dossier-modal";
    
    // Identify default network to select (first key in inf.stats)
    const activeNetworks = Object.keys(inf.stats);
    let selectedNetwork = activeNetworks.includes("instagram") ? "instagram" : activeNetworks[0];

    // Enlaces sociales con botones flexibles que muestran la cuenta individual a la derecha
    let socialLinksHtml = "";
    if (inf.socials.youtube && inf.followers.youtube) {
        const count = formatSocialFollowers(inf.followers.youtube, currentLang);
        socialLinksHtml += `
            <a href="${inf.socials.youtube}" target="_blank" class="dossier-social-btn yt">
                <div class="dossier-social-btn-left">
                    <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor"><path d="M8.051 1.999h.089c.822.003 4.987.033 6.11.335a2.01 2.01 0 0 1 1.415 1.42c.101.38.172.883.22 1.402l.01.104.022.26.008.104c.065.914.073 1.77.074 1.957v.075c-.001.194-.01 1.108-.082 2.06l-.008.105-.009.104c-.05.572-.124 1.14-.235 1.558a2.007 2.007 0 0 1-1.415 1.42c-1.16.312-5.569.334-6.18.335h-.142c-.309 0-1.587-.006-2.927-.052l-.17-.006-.087-.004-.171-.007-.171-.007c-1.11-.049-2.167-.128-2.654-.26a2.007 2.007 0 0 1-1.415-1.419c-.111-.417-.185-.986-.235-1.558L.09 9.82l-.008-.104A31.4 31.4 0 0 1 0 7.68v-.123c.002-.215.01-.958.064-1.778l.007-.103.003-.052.008-.104.022-.26.01-.104c.048-.519.119-1.023.22-1.402a2.007 2.007 0 0 1 1.415-1.42c.487-.13 1.544-.21 2.654-.26l.17-.007.172-.006.086-.003.171-.007A30.4 30.4 0 0 1 8.05 1.999zM6.157 4.904v6.08l5.213-3.04L6.157 4.904z"/></svg>
                    <span>YouTube</span>
                </div>
                <span class="dossier-social-count">${count}</span>
            </a>`;
    }
    if (inf.socials.instagram && inf.followers.instagram) {
        const count = formatSocialFollowers(inf.followers.instagram, currentLang);
        socialLinksHtml += `
            <a href="${inf.socials.instagram}" target="_blank" class="dossier-social-btn ig">
                <div class="dossier-social-btn-left">
                    <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor"><path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.917 3.917 0 0 0-1.417.923A3.927 3.927 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.916 3.916 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.444-.048-3.298c-.04-.851-.175-1.433-.372-1.941a3.926 3.926 0 0 0-.923-1.417A3.911 3.911 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0H8zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599.28.28.453.546.598.92.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.47 2.47 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.478 2.478 0 0 1-.92-.598 2.48 2.48 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233 0-2.136.008-2.388.046-3.231.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92.28-.28.546-.453.92-.598.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045v.002zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92zm-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217zm0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334z"/></svg>
                    <span>Instagram</span>
                </div>
                <span class="dossier-social-count">${count}</span>
            </a>`;
    }
    if (inf.socials.tiktok && inf.followers.tiktok) {
        const count = formatSocialFollowers(inf.followers.tiktok, currentLang);
        socialLinksHtml += `
            <a href="${inf.socials.tiktok}" target="_blank" class="dossier-social-btn tt">
                <div class="dossier-social-btn-left">
                    <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor"><path d="M9 0h1.98c.144.715.54 1.617 1.235 2.512C12.895 3.389 13.797 4 15 4v2c-1.753 0-3.07-.814-4-1.829V11a5 5 0 1 1-5-5v2a3 3 0 1 0 3 3V0Z"/></svg>
                    <span>TikTok</span>
                </div>
                <span class="dossier-social-count">${count}</span>
            </a>`;
    }

    // Generate Tabs HTML
    let tabsHtml = "";
    if (activeNetworks.length > 1) {
        tabsHtml += `<div class="dossier-network-tabs">`;
        activeNetworks.forEach(net => {
            let label = "";
            let classname = "network-tab";
            let icon = "";
            if (net === "instagram") {
                label = "Instagram";
                classname += " ig";
                icon = `<svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor"><path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.917 3.917 0 0 0-1.417.923A3.927 3.927 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.916 3.916 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.444-.048-3.298c-.04-.851-.175-1.433-.372-1.941a3.926 3.926 0 0 0-.923-1.417A3.911 3.911 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0H8zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599.28.28.453.546.598.92.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.47 2.47 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.478 2.478 0 0 1-.92-.598 2.48 2.48 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233 0-2.136.008-2.388.046-3.231.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92.28-.28.546-.453.92-.598.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045v.002zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92zm-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217zm0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334z"/></svg>`;
            } else if (net === "tiktok") {
                label = "TikTok";
                classname += " tt";
                icon = `<svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor"><path d="M9 0h1.98c.144.715.54 1.617 1.235 2.512C12.895 3.389 13.797 4 15 4v2c-1.753 0-3.07-.814-4-1.829V11a5 5 0 1 1-5-5v2a3 3 0 1 0 3 3V0Z"/></svg>`;
            } else if (net === "youtube") {
                label = "YouTube";
                classname += " yt";
                icon = `<svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor"><path d="M8.051 1.999h.089c.822.003 4.987.033 6.11.335a2.01 2.01 0 0 1 1.415 1.42c.101.38.172.883.22 1.402l.01.104.022.26.008.104c.065.914.073 1.77.074 1.957v.075c-.001.194-.01 1.108-.082 2.06l-.008.105-.009.104c-.05.572-.124 1.14-.235 1.558a2.007 2.007 0 0 1-1.415 1.42c-1.16.312-5.569.334-6.18.335h-.142c-.309 0-1.587-.006-2.927-.052l-.17-.006-.087-.004-.171-.007-.171-.007c-1.11-.049-2.167-.128-2.654-.26a2.007 2.007 0 0 1-1.415-1.419c-.111-.417-.185-.986-.235-1.558L.09 9.82l-.008-.104A31.4 31.4 0 0 1 0 7.68v-.123c.002-.215.01-.958.064-1.778l.007-.103.003-.052.008-.104.022-.26.01-.104c.048-.519.119-1.023.22-1.402a2.007 2.007 0 0 1 1.415-1.42c.487-.13 1.544-.21 2.654-.26l.17-.007.172-.006.086-.003.171-.007A30.4 30.4 0 0 1 8.05 1.999zM6.157 4.904v6.08l5.213-3.04L6.157 4.904z"/></svg>`;
            }
            const activeAttr = net === selectedNetwork ? ' class="' + classname + ' active"' : ' class="' + classname + '"';
            tabsHtml += `<button data-net="${net}"${activeAttr}>${icon}${label}</button>`;
        });
        tabsHtml += `</div>`;
    }

    const email = influencerEmails[inf.id] || "javi@buzzmakers-agency.com";
    const noteText = currentLang === "es" ? "BUZZ MAKERS AGENCY • DOSSIER TÉCNICO 2025" : "BUZZ MAKERS AGENCY • TECHNICAL DOSSIER 2025";

    dossierModal.innerHTML = `
        <div class="dossier-inner-content glass-card animate-dossier-open">
            <button class="dossier-close-btn" id="dossier-close" aria-label="Cerrar dossier">&times;</button>
            
            <div class="dossier-grid-layout">
                <!-- COLUMNA IZQUIERDA: FOTO Y ESENCIA -->
                <div class="dossier-left-col">
                    <div class="dossier-profile-pic-container">
                        <img src="${inf.image}" class="dossier-profile-pic" alt="${inf.name}">
                    </div>
                    
                    ${inf.logoHtml}
                    
                    <h2 class="dossier-name">${inf.name}</h2>
                    
                    <!-- Caja de Contrataciones Especial -->
                    <div class="dossier-booking-box">
                        <a href="mailto:${email}?subject=Contratación - ${inf.name}" class="dossier-booking-btn">
                            <span class="booking-btn-text" data-i18n="hire-btn-text">CONTRATAR A</span> ${inf.name.toUpperCase()}
                        </a>
                        <div class="dossier-contact-email-wrap">
                            <span class="dossier-email-label" data-i18n="contact-email-label">Email de Contacto:</span>
                            <a href="mailto:${email}?subject=Contratación - ${inf.name}" class="dossier-email-link">${email}</a>
                        </div>
                    </div>
                    
                    <div class="dossier-social-actions">
                        ${socialLinksHtml}
                    </div>
                    
                    ${inf.secondaryChannel ? `
                    <div class="dossier-sec-channel-card">
                        <div class="sec-channel-slogan">${inf.secondaryChannel.slogan[currentLang]}</div>
                        <a href="${inf.secondaryChannel.link}" target="_blank" class="sec-channel-link-box">
                            <div class="sec-channel-banner-wrap">
                                <img src="${inf.secondaryChannel.banner}" class="sec-channel-banner" alt="${inf.secondaryChannel.title}">
                                <div class="sec-channel-badge-yt">
                                    <svg viewBox="0 0 16 16" fill="currentColor" width="16" height="16"><path d="M8.051 1.999h.089c.822.003 4.987.033 6.11.335a2.01 2.01 0 0 1 1.415 1.42c.101.38.172.883.22 1.402l.01.104.022.26.008.104c.065.914.073 1.77.074 1.957v.075c-.001.194-.01 1.108-.082 2.06l-.008.105-.009.104c-.05.572-.124 1.14-.235 1.558a2.007 2.007 0 0 1-1.415 1.42c-1.16.312-5.569.334-6.18.335h-.142c-.309 0-1.587-.006-2.927-.052l-.17-.006-.087-.004-.171-.007-.171-.007c-1.11-.049-2.167-.128-2.654-.26a2.007 2.007 0 0 1-1.415-1.419c-.111-.417-.185-.986-.235-1.558L.09 9.82l-.008-.104A31.4 31.4 0 0 1 0 7.68v-.123c.002-.215.01-.958.064-1.778l.007-.103.003-.052.008-.104.022-.26.01-.104c.048-.519.119-1.023.22-1.402a2.007 2.007 0 0 1 1.415-1.42c.487-.13 1.544-.21 2.654-.26l.17-.007.172-.006.086-.003.171-.007A30.4 30.4 0 0 1 8.05 1.999zM6.157 4.904v6.08l5.213-3.04L6.157 4.904z"/></svg>
                                </div>
                            </div>
                            <div class="sec-channel-info">
                                <span class="sec-channel-title">${inf.secondaryChannel.title}</span>
                                <span class="sec-channel-subs">${inf.secondaryChannel.subsCount}</span>
                            </div>
                        </a>
                    </div>
                    ` : ""}
                </div>
                
                <!-- COLUMNA DERECHA: MÉTRICAS Y GRÁFICOS -->
                <div class="dossier-right-col">
                    <div class="dossier-right-header">
                         ${tabsHtml}
                    </div>
                    
                    <div id="dossier-stats-container">
                         <!-- Aquí se inyectan las estadísticas de la red social seleccionada -->
                    </div>
                    
                    <div class="dossier-footer-note">
                        <span class="note-logo-sub">${noteText}</span>
                        <span class="note-xxx">XXX</span>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(dossierModal);
    document.body.style.overflow = "hidden";

    // Función interna para renderizar estadísticas de una red específica
    const radius = 32;
    const circumference = 2 * Math.PI * radius;

    const renderNetworkStats = (netKey) => {
        const statsContainer = dossierModal.querySelector("#dossier-stats-container");
        if (!statsContainer) return;

        const netData = inf.stats[netKey];
        if (!netData) return;

        const malePercent = netData.gender.male;
        const femalePercent = netData.gender.female;
        const maleOffset = circumference - (malePercent / 100) * circumference;

        // Generar barras de edad traducidas
        let ageBarsHtml = "";
        netData.ageGroups.forEach(group => {
            const ageLabel = group.label[currentLang];
            ageBarsHtml += `
                <div class="dossier-stat-bar-group">
                    <div class="bar-group-info">
                        <span class="bar-label">${ageLabel}</span>
                        <span class="bar-val">${group.value}%</span>
                    </div>
                    <div class="bar-track">
                        <div class="bar-fill" style="width: 0%;" data-width="${group.value}%"></div>
                    </div>
                </div>
            `;
        });

        // Generar la lista de países traducida
        let countriesHtml = "";
        netData.countries.forEach(country => {
            const countryName = country.name[currentLang];
            countriesHtml += `
                <div class="country-row">
                    <span class="country-name">${countryName}</span>
                    <div class="country-val-wrap">
                        <div class="country-mini-bar" style="width: 0%;" data-width="${country.value}%"></div>
                        <span class="country-pct">${country.value}%</span>
                    </div>
                </div>
            `;
        });

        const dossierTitle = currentLang === "es" ? "Estadísticas de Audiencia" : "Audience Statistics";
        const sexTitle = currentLang === "es" ? "Distribución por Sexo" : "Gender Distribution";
        const maleLabel = currentLang === "es" ? "Hombres" : "Male";
        const femaleLabel = currentLang === "es" ? "Mujeres" : "Female";
        const ageTitle = currentLang === "es" ? "Grupos de Edad" : "Age Groups";
        const countriesTitle = currentLang === "es" ? "Área Geográfica Principal" : "Main Geographical Area";

        statsContainer.innerHTML = `
            <h3 class="dossier-section-title">&quot;${dossierTitle}&quot;</h3>
            <p class="dossier-date-range ${netKey}">${getFormattedDateRange(currentLang)}</p>
            
            <div class="dossier-metrics-grid">
                <!-- Gráfico circular de Género -->
                <div class="dossier-stat-card sex-ratio-card">
                    <h4 class="stat-card-title">&quot;${sexTitle}&quot;</h4>
                    <div class="donut-chart-wrapper">
                        <svg class="donut-svg" viewBox="0 0 80 80">
                            <circle class="donut-track" cx="40" cy="40" r="${radius}" fill="none" stroke="rgba(255,255,255,0.03)" stroke-width="8"/>
                            <circle class="donut-fill" cx="40" cy="40" r="${radius}" fill="none" stroke="${netKey === 'instagram' ? '#d62976' : (netKey === 'youtube' ? '#ff0000' : '#00f2fe')}" stroke-width="8" 
                                    stroke-dasharray="${circumference}" stroke-dashoffset="${maleOffset}" />
                        </svg>
                        <div class="donut-text">
                            <span class="donut-percent">${malePercent}%</span>
                            <span class="donut-label">&quot;${maleLabel}&quot;</span>
                        </div>
                    </div>
                    <div class="gender-legend">
                        <div class="legend-item"><span class="legend-color ${netKey}"></span> &quot;${maleLabel}&quot;: ${malePercent}%</div>
                        <div class="legend-item"><span class="legend-color female" style="background-color: rgba(255,255,255,0.2);"></span> &quot;${femaleLabel}&quot;: ${femalePercent}%</div>
                    </div>
                </div>

                <!-- Gráfico de Edad -->
                <div class="dossier-stat-card age-card">
                    <h4 class="stat-card-title">&quot;${ageTitle}&quot;</h4>
                    <div class="age-bars-container">
                        ${ageBarsHtml}
                    </div>
                </div>

                <!-- Países Principales -->
                <div class="dossier-stat-card countries-card">
                    <h4 class="stat-card-title">&quot;${countriesTitle}&quot;</h4>
                    <div class="countries-list">
                        ${countriesHtml}
                    </div>
                </div>
            </div>
        `.replace(/\&quot;/g, '"');

        // Animar las barras después de renderizar
        setTimeout(() => {
            const fills = statsContainer.querySelectorAll(".bar-fill, .country-mini-bar");
            fills.forEach(fill => {
                const targetWidth = fill.getAttribute("data-width");
                fill.style.width = targetWidth;
            });
        }, 50);
    };

    // Renderizar red por defecto inicialmente
    renderNetworkStats(selectedNetwork);

    // Eventos de click en las pestañas
    const tabs = dossierModal.querySelectorAll(".network-tab");
    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            tabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            
            const netKey = tab.getAttribute("data-net");
            renderNetworkStats(netKey);
        });
    });

    // Evento de cierre
    const closeBtn = dossierModal.querySelector("#dossier-close");
    const closeModal = () => {
        const inner = dossierModal.querySelector(".dossier-inner-content");
        inner.className = "dossier-inner-content glass-card animate-dossier-close";
        dossierModal.style.opacity = "0";
        // Clear hash if it is currently set to this influencer
        if (window.location.hash === '#' + inf.id) {
            history.pushState(null, null, '#roster');
        }
        setTimeout(() => {
            dossierModal.remove();
            document.body.style.overflow = "";
        }, 350);
    };
    
    closeBtn.addEventListener("click", closeModal);
    dossierModal.addEventListener("click", (e) => {
        if (e.target === dossierModal) closeModal();
    });
}/* ==========================================================================
   INTERACCIÓN DEL HEADER (CAMBIO CON SCROLL)
   ========================================================================== */
function setupHeaderScroll() {
    const header = document.querySelector(".header");
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("section");
    
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
        
        let currentSectionId = "";
        sections.forEach(sec => {
            const sectionTop = sec.offsetTop;
            if (window.scrollY >= (sectionTop - window.innerHeight * 0.4)) {
                currentSectionId = sec.getAttribute("id");
            }
        });
        
        if (currentSectionId) {
            navLinks.forEach(link => {
                link.classList.remove("active");
                if (link.getAttribute("href") === `#${currentSectionId}`) {
                    link.classList.add("active");
                }
            });
        }
    });
}

/* ==========================================================================
   MENÚ RESPONSIVO MÓVIL
   ========================================================================== */
function setupMobileMenu() {
    const toggle = document.getElementById("menu-toggle");
    const navbar = document.getElementById("navbar");
    const navLinks = document.querySelectorAll(".nav-link:not(.lang-btn)");
    
    toggle.addEventListener("click", () => {
        toggle.classList.toggle("active");
        navbar.classList.toggle("open");
    });
    
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            toggle.classList.remove("active");
            navbar.classList.remove("open");
        });
    });
}

/* ==========================================================================
   FORMULARIO DE CONTACTO
   ========================================================================== */
function setupContactForm() {
    const form = document.getElementById("contact-form");
    const statusMsg = document.getElementById("form-status");
    if (!form) return;
    
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const name = document.getElementById("form-name").value;
        const email = document.getElementById("form-email").value;
        
        statusMsg.innerText = dictionary["form-status-sending"][currentLang];
        statusMsg.className = "form-status-msg success";
        
        setTimeout(() => {
            const successText = dictionary["form-status-success"][currentLang];
            statusMsg.innerText = `${successText} (${email})`;
            statusMsg.className = "form-status-msg success";
            form.reset();
            
            setTimeout(() => {
                statusMsg.className = "form-status-msg";
            }, 6000);
        }, 1200);
    });
}

/* ==========================================================================
   ANIMACIONES DE ENTRADA CON SCROLL (Intersection Observer)
   ========================================================================== */
function setupScrollReveal() {
    const observerOptions = {
        root: null,
        rootMargin: "0px",
        threshold: 0.15
    };
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("revealed");
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    const elementsToReveal = document.querySelectorAll(".scroll-reveal-card, .about-card, .stats-bar, .contact-info, .contact-form-container");
    elementsToReveal.forEach(el => {
        revealObserver.observe(el);
    });
}

/* ==========================================================================
   VIDEO DE FONDO DEL HERO ANIMADO POR IA
   ========================================================================== */
function setupHeroVideo() {
    const video = document.getElementById("hero-video-bg");
    if (!video) return;
    
    // Forzar recarga si el navegador ha cambiado de source responsivo (móvil/PC)
    const sources = video.getElementsByTagName("source");
    if (sources.length > 0) {
        video.load();
    }
    
    // Una vez que el vídeo empieza a reproducirse, se difumina sobre el fondo estático
    video.addEventListener("playing", () => {
        video.classList.add("video-ready");
    });
    
    // Forzar a congelar exactamente en el último frame (puertas elevadas y quietas)
    video.addEventListener("ended", () => {
        video.pause();
    });
    
    // En caso de que se cargue rápido por caché del navegador
    if (video.readyState >= 3) {
        video.classList.add("video-ready");
    }
}

/* ==========================================================================
   NAVEGACIÓN POR ENLACES INTERNOS (DEEP LINKING PARA INFLUENCERS)
   ========================================================================== */
function setupHashNavigation() {
    // Verificar hash inicial al cargar la página
    const handleInitialHash = () => {
        const hash = window.location.hash.substring(1);
        if (hash) {
            const influencer = influencers.find(inf => inf.id === hash.toLowerCase());
            if (influencer) {
                setTimeout(() => {
                    const rosterSection = document.getElementById("roster");
                    if (rosterSection) {
                        rosterSection.scrollIntoView({ behavior: 'smooth' });
                    }
                    openDossier(influencer);
                }, 400); // Pequeño retraso para dar tiempo a renderizar la cuadrícula
            }
        }
    };
    
    handleInitialHash();

    // Escuchar cambios de hash (historial de navegación)
    window.addEventListener("hashchange", () => {
        const hash = window.location.hash.substring(1);
        const openModal = document.getElementById("dossier-modal");
        
        if (!hash || hash.toLowerCase() === 'roster') {
            if (openModal) {
                const closeBtn = openModal.querySelector("#dossier-close");
                if (closeBtn) {
                    closeBtn.click();
                } else {
                    openModal.remove();
                    document.body.style.overflow = "";
                }
            }
        } else {
            const influencer = influencers.find(inf => inf.id === hash.toLowerCase());
            if (influencer) {
                // Si ya hay un modal abierto, lo quitamos directamente para alternar rápido
                if (openModal) {
                    openModal.remove();
                    document.body.style.overflow = "";
                }
                const rosterSection = document.getElementById("roster");
                if (rosterSection) {
                    rosterSection.scrollIntoView({ behavior: 'smooth' });
                }
                openDossier(influencer);
            }
        }
    });
}
