import { Component } from "react";

export default class Navbar extends Component
{
    render()
    {
        return<>
        <div>
        <div id="text">
           <h3>BROWSE MENU CATEGORIES</h3>
           
        </div>
        <table id="table">
            <tr>
                <th colSpan={2} rowSpan={2}><img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/items/xl/D-PR00002951.jpg?ver=75.87" alt="" />
                 <p>EPIC BUCKET OF THE DAY</p> </th>
                
                <th> <img src="https://images.ctfassets.net/wtodlh47qxpt/4AcPJzGNNxfXiF1rWvlydj/2a8548a717ff678fbfb0d881b7367ba8/KFC-Gold-Burger-White-Category-23MAY_4.jpg?fm=webp&fit=fill" alt="" /> <p>GOLD EDITION</p></th>
                <th><img src="https://images.ctfassets.net/wtodlh47qxpt/7zQ4a4xD9BW9Qyl03WlTqR/bbcea04b544b8700ea7fe7834d85feb7/KFC-Box-Meals.jpg?fm=webp&fit=fill" alt="" /> <p>BOX MEALS</p></th>
            </tr>
            <tr>
                <th><img src="https://images.ctfassets.net/wtodlh47qxpt/5iYMlSgO8gr09Rjbn185qs/8f330ee5eb94ba4eff4f4552e361218d/KFC-Variety-Bucket.jpg?fm=webp&fit=fill" alt="" /> <p>VARIETY BUCKETS</p> </th>
                <th><img src="https://images.ctfassets.net/wtodlh47qxpt/169o6qKazOgakFLMKkHUGY/d9d657af816a140bdaf3f5a7d64e3ef7/KFC-Veg.jpg?fm=webp&fit=fill" alt="" /><p>VEG</p> </th>
            </tr>
            <tr>
                <th><img src="https://images.ctfassets.net/wtodlh47qxpt/2A4wJjZ8ZvCyj7RSxI3iTk/f403b8ceb2f120bf7ef36d5a913ddf6f/KFC-White-Chicken-Bucket.jpg?fm=webp&fit=fill" alt="" /><p>CHICKEN BUCKETS</p></th>
                <th><img src="https://images.ctfassets.net/wtodlh47qxpt/3NdeHBtjjYPHMAoOTpEZ0w/d6c6fadd15bcfa8f6bc969aa02207f0c/KFC-Burger.jpg?fm=webp&fit=fill" alt="" /><p>BURGERS</p></th>
                <th><img src="https://images.ctfassets.net/wtodlh47qxpt/5VQAImh8fghx8cYtmjRBxu/050c6b65545546ecca314321a5dddc15/CAT89?fm=webp&fit=fill" alt="" /><p>SNACKS</p></th>
                <th><img src="https://images.ctfassets.net/wtodlh47qxpt/7tEmaFwdTOKmVNf724nD21/cb386eac4c508bce817d3daa22a1d3b6/KFC-rice-bowl.jpg?fm=webp&fit=fill" alt="" /><p>RICE BOWLZ</p></th>
            </tr>
            <tr>
                <th><img src="https://images.ctfassets.net/wtodlh47qxpt/1cS5c1DDcmYuwT0g2edC3f/48712d8b753b8cb6c6abd662398fec70/KFC-Beverages.jpg?fm=webp&fit=fill" alt="" /><p>BEVERAGE & DESSERTS</p></th>
                <th colSpan={3}><img src="https://online.kfc.co.in/static/media/Finger_lickInDesk.a7d05386.svg" alt="" /><p>VIEW ALL MENU ➡️</p></th>
            </tr>
        </table>
        </div>
        </>
    }
}