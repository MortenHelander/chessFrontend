
export default function AnimatedBackground({calm}){

    let background = "animated-bg";

    if(calm){
        background += " animated-bg--calm";
    }

    return (
        <div className={background}>
        <div className="animated-bg__blob animated-bg__blob--1"></div>
        <div className="animated-bg__blob animated-bg__blob--2"></div>
        <div className="animated-bg__blob animated-bg__blob--3"></div>
        <div className="animated-bg__board"></div>
        </div>
    )
}