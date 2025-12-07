import Button from "./components/atomicComponents/Button.tsx";
// import HeroSection from "./components/sections/HeroSection.tsx";
import Home from "./Pages/Home.tsx";


const App = () => {
    return (
        <>
            <Home/>
            <div className={"font-bold"}>
                App
                <Button
                    title={"Click Me"}
                    type={"button"}
                    className={"bg-blue-500 m-4 p-4 text-white rounded-full hover:bg-blue-700"}
                    onClick={() => console.log("clicked")}
                />
            </div>
        </>

    );
};

export default App;
