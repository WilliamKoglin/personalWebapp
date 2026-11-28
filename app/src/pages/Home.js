import '../App.css';
import '../cssFiles/Home.css';

function Home() {
  

return (
  <div className="Home">
    <div className="home-header">
        
        <div className='home-header-middle'>
            <h1>Welcome to the Home Page</h1>
            <p>This is the home page of our application.</p>
            <p>Use the navigation bar to explore other pages.</p>
        </div>

        <div className="home-header-right">
            <img className='home-image' src='./assets/IMG_5964.jpeg' alt='William Koglin'></img>
        </div>
    </div>

    <div className='about-box'>
      <h4>About This Project</h4>
      <p>This website was made by an intern William Koglin, during the summer of his junior year of high school. This website contains his first attempt at putting elements on a website, his first experience at api calling, and his first interaction with putting guidelines on an AI model.</p>
      <p className="project-update"><strong>Project update:</strong> As of 11/27/2027, the recipe and joke features have been trimmed from the app because the SampleAPIs sources were discontinued. The homepage remains to preserve the project's origin, and the chat is the active feature.</p>
    </div>

    
  </div>
        

);
}
export default Home;
