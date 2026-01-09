import Course from './Course'
import htmlimg from './assets/htmlimg.png'
import cssimg from './assets/cssimg.jpg'
import jsimg from './assets/jsimg.jpg'

const Courselist=()=>{

    const Courses=[{
        id:1,
        img:htmlimg,
         name:"HTML",
         title:"HTML IS THE BACKBONE",
          price:49
        },
          {
            id:2,
            img:cssimg,
             name:"CSS",
              title:"CSS IS USED FOR STYLING",
               price:99
          },
          {
            id:3,
            img:jsimg,
             name:"JAVASCRIPT",
              title:"JS IS FOR MANPULATION",
               price:199
          },{
            id:4,
            img:jsimg,
            name:"react",
            title:"FRAMEWORK OF REACT",
            price:299
          }
        ]
    
   /*  Courses.sort((x,y)=>y.price-x.price)

    const lowcourses=Courses.filter((course)=>course.price<=199) */

    const listcourse =Courses.map(
        (course)=><Course key={course.id} name={course.name}
        img={course.img}
        price={course.price}
        title={course.title}/>)
        
    

    return(
        <>
        {listcourse}
        </>
    );
}
export default Courselist