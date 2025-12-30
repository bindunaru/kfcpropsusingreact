import { Component } from "react";
export default class Header extends Component
{
    render()
    {
        return <>
       <div>
        <hr />
         <div id="list1">
            <ul >
                <li id="location">📍Allow location access for local store menu and promos</li>
                <li id="set"><button>Set Location</button></li>
            </ul>
            <hr />
        </div>
        <div id="list2">
            <ul>
                <li><img src="https://online.kfc.co.in/static/media/MenuIcon.e607771f.svg" alt="" /></li>
                <li><img src="https://online.kfc.co.in/static/media/kfcLogo.492728c6.svg" alt="" /></li>
                <li>Menu</li>
                <li>Deals</li>
                <li>👤Signin</li>
                <li>🍗</li>
            </ul>
            <hr />
        </div>
        <div id="list3">
            <ul>
                <li>LET'S ORDER FOR DELIVERY, PICK UP, OR DINE-IN</li>
                <li id="start"><button>Start Order</button></li>
            </ul>
        </div>
       </div>

        </>
    }
}