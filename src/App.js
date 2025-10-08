import { Fragment } from "react/jsx-runtime";
import { NavLink } from "react-router-dom";

function App() {
  return (
    <Fragment>
      <header className="header flex items-center justify-center gap-x-5 py-10 mb-10">
        <span className="text-primary">Home</span>
        <span>Movies</span>
    </header>
    <section className="banner h-[400px] page-container">
      <div className="w-full h-full rounded-lg relative">
        <div className="overlay absolute inset-0 bg-gradient-to-t from-[rgba(0,0,0,0.8)] to-[rgba(0,0,0,0)] rounded-lg"></div>
        <img 
        src="https://realbiz.vn/wp-content/uploads/2023/06/ha-long-bay-vinh-ha-long-la-mot-trong-nhung-diem-du-lich-noi-tieng-va-dep-nhat-o-viet-nam.jpg" 
        alt="Hạ Long"
        className="object-cover w-full h-full rounded-lg"
        />
        <div className="absolute left-5 bottom-5 w-full text-white">
          <h2 className="font-bold text-3xl mb-3 font-title">Vịnh Hạ Long</h2>
          <div className="flex items-center gap-x-3 mb-8">
            <span className="px-4 py-2 border border-white rounded-md">Adventure</span>
            <span className="px-4 py-2 border border-white rounded-md">Beach</span>
            <span className="px-4 py-2 border border-white rounded-md">Excited</span>
          </div>
          <NavLink to="/movies" className="px-6 py-3 bg-primary inline-block font-medium rounded-lg">Travel now!</NavLink>
        </div>
      </div>
    </section>
    </Fragment>  
  );
}

export default App;
