import { Component } from "react";
import Header from "./classcomponent/Header";
import Navbar from "./classcomponent/Navbar";
import Banner from "./classcomponent/Banner";
import Cart from "./classcomponent/Cart";
import Footer from "./classcomponent/Footer";
import { cartData,footerData } from "./data";
export default class Kfc extends Component{
    render()
    {
        return<>
        <Header></Header>
        <Navbar></Navbar>
        <Banner></Banner>
        <div style={{display:"flex",gap: "20px",flexWrap:"wrap" , 
        justifyContent:"space-evenly" }}>
            {cartData.map(item=>
                {
                    return <Cart bannerimg={item.bannerImage} 
                    badge={item.badgeText} title={item.title}
                    min={item.minOrderValue} cta={item.ctaText}
                    details={item.detailsLink}/>
                }
            )}
        </div>
       <div>
        <Footer columns={footerData.columns}
                 brand={footerData.brand}
                 extra={footerData.extras}
                 socialLinks={footerData.socialLinks}
                 copyRight={footerData.copyright}/>
       </div>
        </>
    }
}