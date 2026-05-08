import c1 from "../image/c1.jpg"
import c2 from "../image/c2.jpg"
import c3 from "../image/c3.jpg"
import c4 from "../image/c4.jpg"
function Recom(){
    return(
<div class="recomended">
        <h1 class="recomended__title">Recomended for you</h1>
        <p>pick the best fit</p>
        <div class="recomended__container">
            <div class="course-card">
                <img src={c1} alt="C1"/>
                <h3>2026 python Data visualization Masterclass</h3>
                <p>col steele</p>
                <p>4.9 ⭐⭐⭐⭐</p>
                <p>449 <del>999</del> </p>
            </div>
            <div class="course-card">
                <img src={c2} alt=""/>
                <h3>Web Development Bootcamp 2026</h3>
                <p>col steele</p>
                <p>4.9 ⭐⭐⭐⭐</p>
                <p>449 <del> 1999</del></p>
            </div>
            <div class="course-card">
                <img src={c3} alt=""/>
                <h3>Master UI/UX Designing with Figma</h3>
                <p>col steele</p>
                <p>4.9 ⭐⭐⭐⭐</p>
                <p>449 <del>800</del></p>
            </div>
            <div class="course-card">
                <img src={c4} alt=""/>
                <h3>Basic to Advanced programming with JMTECH</h3>
                <p>col steele</p>
                <p>4.9 ⭐⭐⭐⭐</p>
                <p>449 <del>999</del></p>
            </div>
        </div></div>
    )
}
export default Recom;
