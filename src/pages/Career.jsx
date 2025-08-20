
const Career = () => {

  return <div className="text-white w-full min-h-screen bg-[#111] ">

  <div className=" min-h-screen bg-[#111] ">
    <p className=" text-[20px] p-6 pt-8 md:w-[60%] mx-auto"> 

        At  &nbsp;
         <span className="text-red-500">O</span>
          <span className=" text-orange-500">m</span>
          <span className="text-blue-500">j</span>
          <span className="text-yellow-500">i</span>
          <span className="text-white" > Productions</span>
        
         , we craft powerful films & web series, music , video  with creativity and precision. 
        We seeking for passionate <span className="italic font-bold">storytellers, Cameraman, actor, actress, technicians,</span> and visionaries director  eager to innovate  with us. 
        Join us to shape unforgettable cinematic experiences, pushing boundaries and bringing stories that target masses and 
        inspire, connect, and bring audiences in multiple languages.

      </p>

    <h3 className="pt-8 md:pl-32 text-[25px] text-left p-4"> Apply now !</h3>

  {/* <div className="flex w-[90%] md:w-[70vw] pl-[10vw] h-[100vh] md:mx-auto"> */}
    {/* <div className="flex flex-col w-[90%] md:w-[70vw] px-[5vw] md:px-0 pl-[10vw] h-[100vh] md:mx-auto"> */}
      <div className="flex flex-col w-[90%] md:w-[70vw] px-[5vw] md:px-0 mx-auto pb-12">


      <form action="https://formsubmit.co/omjiproduction9@gmail.com" method="POST">

    <div className="md:m-4 flex items-center gap-[10px]">
        <label> Name </label>
        <input type="text" required name="name"  className=" rounded-md md:ml-4 border-b border-gray-200 focus:outline-none focus:border-blue-800 p-2 w-[70%] md:w-[50%]" ></input>
   </div>

   <div className="md:m-4 flex items-center gap-[10px]">
        <label> Age </label>
        <input type="number" required min="0" step="1"  name="age" className="no-spinner ml-4 rounded-md border-b border-gray-200 focus:outline-none focus:border-blue-800 p-2 rounded-md w-[70%] md:w-[50%]" ></input>
    </div>

    <div className="md:m-4 flex items-center gap-[10px]">
        <label> Email </label>
        <input type="email" required name="email" className=" rounded-md ml-4 border-b border-gray-200 focus:outline-none focus:border-blue-800 p-2 rounded-md w-[70%] md:w-[50%]"></input>
     </div>

      <div className="md:m-4 flex items-center gap-[10px]">
        <label> Number </label>
        <input type="tel" required pattern="[0-9] {10}" maxLength="10"  name="age" className="no-spinner ml-4 rounded-md border-b border-gray-200 focus:outline-none focus:border-blue-800 p-2 rounded-md w-[70%] md:w-[50%]"></input>
    </div>

     <div className="md:m-4 flex items-center gap-[10px]">
        <label> Address </label>
        <input type="textarea" required name="address" className="rounded-md  ml-4 border-b border-gray-200 focus:outline-none focus:border-blue-800 p-2 rounded-md w-[70%] md:w-[50%]"></input>
     </div>

     <div className="md:m-4 flex items-center gap-[5px]">
        <label>Job Profile </label>
        <input type="text" required name="job" className="rounded-md ml-4 border-b border-gray-200 focus:outline-none focus:border-blue-800 p-4 rounded-md w-[70%] md:w-[50%]"></input>
    </div> 

    <div className=" md:m-4 flex items-center gap-[10px]">
        <label>Experience (in year) </label> 
        <input type="number" required min="0" step="1" name="experience" className="no-spinner ml-4 rounded-md border-b border-gray-200 focus:outline-none focus:border-blue-800 p-4 rounded-md w-[40%] md:w-[50%]"></input>
    </div>

    <div className=" p-2 md:m-4 flex items-center gap-[10px]">
        <label>Upload Profile</label>
        <input type="file" required accept=".jpg, .png, video/mp4, .pdf, .mov/*" name="job" className="rounded-md ml-4 border-b border-gray-200 focus:outline-none focus:border-blue-800 p-2 w-[50%] md:w-[50%]"></input>
    </div> 

    <div className=" md:m-4 flex flex-col mt-4 items-center gap-[10px]">  
        <label className="w-full"> why you think you are suitable for this role ? </label>
        <textarea required name="message" rows={4} className="rounded-md md:border-b border focus:outline-none md:focus:border-blue-800 focus:border-blue-800 p-2 rounded-md w-full md:w-[20vw] md:ml-4"></textarea>
    </div> 

  <div className=" md:m-4 text-center "> 
      <button type="submit" className="bg-blue-600 text-white p-2 mt-8 rounded-md cursor-pointer md:w-[10vw] w-full text-lg font-bold "> Apply </button>
  </div> 

      </form>
      </div>
  </div>
  </div>

};

export default Career;