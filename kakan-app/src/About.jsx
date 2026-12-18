import './App'
import Header from './Header'

function About(){
    let data =[
        {
            name:"kakan",
            date:"17/12/2026",
            description: "Founder of AshreiTech with 15+ years in global tech investments and venture growth. Leads strategy and fund operations.",

        },

         {
            name:"kakan",
            date:"17/12/2026",
            description: "Founder of AshreiTech with 15+ years in global tech investments and venture growth. Leads strategy and fund operations.",

        },

         {
            name:"kakan",
            date:"17/12/2026",
            description: "Founder of AshreiTech with 15+ years in global tech investments and venture growth. Leads strategy and fund operations.",

        },

         {
            name:"kakan",
            date:"17/12/2026",
            description: "Founder of AshreiTech with 15+ years in global tech investments and venture growth. Leads strategy and fund operations.",

        },

         {
            name:"kakan",
            date:"17/12/2026",
            description: "Founder of AshreiTech with 15+ years in global tech investments and venture growth. Leads strategy and fund operations.",

        },

    ]
    return(
        <>
        <Header/>
        <section className='news'>
            <div className='news-box-wapper'>
                {data.map(function(item){
                    return(
                    <div>
                        <h1>{item.name}</h1>
                        <h3>{item.date}</h3>
                        <p>{item.description}</p>
                    </div>
                )}
            )}

            </div>

        </section>
        </>
    )
}
export default About