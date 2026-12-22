import React from 'react';
import {Link} from 'react-router-dom';
function Team() {
    return (
        <div className='container'>
            <div className='row p-5'>
                <h1 className='fs-2 text-center'>About Me</h1>
            </div>
            <div className='row text-muted'
                style={{ lineHeight: "1.8", fontSize: "1.2em" }}>
                <div className='col-sm-12 col-lg-6 mt-5 p-5 text-center'>
                    <img src="/media/images/AboutMe.png" style={{width:"80%"}} />
                    <h1 className='fs-4 mt-4'>Mahi Khandelwal</h1>
                    <p className='fs-6'>Website Developer</p>

                </div>
                <div className='col-sm-12 col-lg-6 mt-5' >
                    <p >
                        Hi! I'm Mahi Khandelwal, a B.Tech student in Electronics and Telecommunication Engineering at IET DAVV, with a strong interest in software development and technology.
                    </p>

                    <p>
                        I'm passionate about building web applications and turning ideas into functional, user-friendly solutions. I work with technologies like HTML, CSS, JavaScript, React.js, Node.js, Express.js, MongoDB, and SQL, and enjoy exploring new tools and technologies.
                    </p>

                    <p >
                        Apart from development, I actively practice Data Structures and Algorithms using C++, which helps me strengthen my problem-solving and logical thinking skills. I believe in continuous learning and improving myself through hands-on projects and challenges.
                    </p>

                    <p >
                        I'm always excited to learn, collaborate, and connect with people who share an interest in technology and innovation. Feel free to connect with me on <Link to="https://www.linkedin.com/in/mahi-khandelwal-01162802m" style={{textDecoration:"None"}}>LinkedIn</Link> or explore my projects on <Link to="https://github.com/Mahi02042006" style={{textDecoration:"None"}}>GitHub</Link>. My goal is to grow as a software developer, take on new challenges, and create solutions that make a difference.
                    </p>

                </div>
            </div>
        </div>
    );
}

export default Team;