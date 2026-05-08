
function Navbar(){
    return(
<div class="navbar">
       
        <div class="navbar__s1">
            <h1 class="navbar__s1__title">udemy</h1>

        </div>
        <div class="navbar__s2">
            <i class="fa-solid fa-magnifying-glass" style={{color: "rgb(0, 0, 0)"}}></i>
            <input type="text" placeholder="searh here..."/>
        </div>
        <div class="navbar__s3">
            <p>courses</p>
            <p>my learning</p>
            <i class="fa-solid fa-cart-shopping" style={{color: "rgb(0, 0, 0)"}}></i>
            <i class="fa-solid fa-bell" style={{color: "rgb(0, 0, 0)"}}></i>
            <i class="fa-solid fa-user" style={{color: "rgb(0, 0, 0)"}}></i>
        </div>

    </div>
    )

}
export default Navbar;