import { Component } from "react"

export default class Cart extends Component
{
    constructor(props)
    {
        super(props)
    }
    render()
    {
        console.log(this.props);
        
        return(
            <>
            <div style={{width:"280px",padding:"16px",border:"2px solid black",borderRadius:"8px",display:"flex",flexDirection:"column",gap:"8px",backgroundColor:"white",boxShadow:"0 4px 8px rgba(0,0,0,0.1)"}}>
                <img style={{
                    backgroundColor: "black",
                    color: "white",
                    padding: "2px 6px",
                    borderRadius: "4px",
                    width: "fit-content"
        }}>{this.props.bannerimg}</img>
                <h6>{this.props.badge}</h6>
                <h2>{this.props.title}</h2>
                <p>{this.props.min}</p>
                <button  style={{
          marginTop: "auto",
          padding: "6px",
          backgroundColor: "black",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer"
        }}>{this.props.cta}</button>
                <p>{this.props.details}</p>
            </div>
            </>
        )
    }
}