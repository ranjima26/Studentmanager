import React from 'react'
import { Link } from 'react-router-dom'
import { FaTwitter } from "react-icons/fa";
import { BsInstagram } from "react-icons/bs";
import { FaLinkedin } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";

function Landingpage() {
  return (
    <>
      <section style={{ width: '100%', overflow: 'hidden', height: '450px', backgroundImage: "url('https://knowledgeworks.org/wp-content/uploads/2025/05/Role-of-a-Teacher-1024x536.jpg')", backgroundAttachment: 'fixed', backgroundRepeat: 'no-repeat', backgroundSize: 'cover' }}>

        <div className='row pt-5'>
          <div className="col-12 col-md-4"></div>
          <div className="col-12 col-md-4  py-5 rounded my-5 text-center text-light">

            <h2 className='fs-1 ' style={{ color: "HighlightText" }}> Simplify Your Campus Life</h2>
            <h4 style={{ color: "HighlightText" }} >Take control of your academic world and focus on what truly matters: learning.</h4>
            <Link to={'/form'}><button className='btn btn-success mt-3'>Get Started</button></Link>
          </div>
          <div className="col-12 col-md-4"></div>

        </div>
      </section>

      <section style={{ backgroundColor: "beige" }}>

        <h4 className='text-center p-4 fs-1 text-success'>Stay Organized</h4>
        <p className='fs-3 text-center'>Empowering tomorrow's leaders, one student at a time.</p>
        <div className="row align-item-center">
          <div className="col-12 col-md-6 px-5">
            <h3 className='text-success '>Track Your Progress :</h3>
            <h4 className='text-dark'>Grades</h4>
            <p>View Your Grades.</p>

            <h4>Attendance</h4>
            <p>View Your Attendance,Your Attendance Shapes Your Academic Journey.</p>

            <h4>Assignment History</h4>
            <p>Check Your Assignment History,Unlock Your Accademic Potential,one Assignment at a Time.</p>

            <button className='btn btn-outline-warning rounded-pill'>Read More →</button>


          </div>
          <div className="col-12 col-md-6">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Professor_Teaching_a_Student_Cartoon.svg/2560px-Professor_Teaching_a_Student_Cartoon.svg.png" alt="" className='w-75 ms-5' />

          </div>

        </div>
      </section>

      <section style={{ width: "100%", overflow: "hidden", height: "450px", backgroundImage: "url('https://www.shutterstock.com/image-vector/cartoon-urban-cityscape-college-campus-600w-1865285446.jpg')", backgroundAttachment: "fixed", backgroundSize: "cover" }}>

      </section>

      <section>
        <h4 className='text-center text-success p-5 fs-1'>Testimony</h4>
        <div className="row">
          <div className="col-4">
            <div className='card' style={{ width: '100%' }}>
              <img src="https://umaine.edu/edhd/wp-content/uploads/sites/54/2023/03/Teacher-burnout-news-feature.jpg" alt="" />
              <div className='card-body'>
                <h5 className='card-title text-center text-dark'>Treesa John</h5>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab laboriosam ratione molestias deleniti expedita quod ad tempore voluptatibus illo atque. Delectus veniam exercitationem beatae ullam impedit sit error eius</p>
                <div className='card-footer text-center'>
                  <a href="" className='mx-1 text-dark'><FaTwitter /></a>
                    <a href="" className='mx-1 text-dark'><BsInstagram /></a>
                      <a href="" className='mx-1 text-dark'><FaLinkedin /></a>
                      <a href="" className='mx-1 text-dark'><FaWhatsapp /></a>


                </div>

              </div>

            </div>

           

          </div>
          <div className="col-4">

            <div className='card' style={{ width: '100%' }}>
              <img src="https://www.shutterstock.com/image-photo/asian-elderly-man-holding-book-600nw-2204006681.jpg" alt="" />
              <div className='card-body'>
                <h5 className='card-title text-center text-dark'>Alexander</h5>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab laboriosam ratione molestias deleniti expedita quod ad tempore voluptatibus illo atque. Delectus veniam exercitationem beatae ullam impedit sit error eius</p>
                <div className='card-footer text-center'>
                  <a href="" className='mx-1 text-dark'><FaTwitter /></a>
                    <a href="" className='mx-1 text-dark'><BsInstagram /></a>
                      <a href="" className='mx-1 text-dark'><FaLinkedin /></a>
                      <a href="" className='mx-1 text-dark'><FaWhatsapp /></a>


                </div>

              </div>

            </div>

          </div>
          <div className="col-4">

            <div className='card' style={{ width: '100%' }}>
              <img src="https://media.istockphoto.com/id/1470444876/photo/positive-asian-teacher-man-smiling-writing-on-whiteboard-in-classroom.jpg?s=612x612&w=0&k=20&c=CPprn94m1p-BpZcSRbmB3kPV5-4nJdz2B-nR0a37j8s=" alt="" />
              <div className='card-body'>
                <h5 className='card-title text-center text-dark'>Yejin Choi</h5>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab laboriosam ratione molestias deleniti expedita quod ad tempore voluptatibus illo atque. Delectus veniam exercitationem beatae ullam impedit sit error eius</p>
                <div className='card-footer text-center'>
                  <a href="" className='mx-1 text-dark'><FaTwitter /></a>
                    <a href="" className='mx-1 text-dark'><BsInstagram /></a>
                      <a href="" className='mx-1 text-dark'><FaLinkedin /></a>
                      <a href="" className='mx-1 text-dark'><FaWhatsapp /></a>


                </div>

              </div>

            </div>

          </div>
        </div>
      </section>

      <section style={{ width: "100%", overflow: "hidden", height: "450px", backgroundImage: "url('https://img.pikbest.com/wp/202345/graduate-student-cartoon-students-celebrating-graduation_9586641.jpg!sw800')", backgroundAttachment: "fixed", backgroundSize: "cover" }}>

      </section>

    </>
  )
}

export default Landingpage