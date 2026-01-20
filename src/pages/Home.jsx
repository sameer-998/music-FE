import React, { useEffect, useState } from "react";
import { adddetails, deletedetails, editdetails, getdetails } from "../services/Allapi";

import Card from "react-bootstrap/Card";
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import TextField from '@mui/material/TextField';
import { BsSpotify } from "react-icons/bs";

const Home = () => {
  useEffect(() => {
    getdata();
  }, []);

  const [bikedtl, setbikedtl] = useState([]);
  const [inputval, setinputval] = useState({
    image: "",
    music: "",
    discrib: "",
  });

  const[editval,seteditval]=useState({
    image: "",
    music: "",
    discrib: "",
  });

  const getdata = async () => {
    try {
      let apiresponse = await getdetails();
      if (apiresponse.status == 200) {
        setbikedtl(apiresponse.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const addclick = async () => {
    try {
      let apiresponse = await adddetails(inputval);
      if (apiresponse.status == 201) {
        alert("sucess");
        getdata();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const deleteclick=async(id)=>{
    try {
      let apiresponce= await deletedetails(id)
      if (apiresponce==200) {
        alert("deleted")
        getdata()
      }
    } catch (error) {
      console.log(error)
    }
  }


  const editclick=async()=>{
    try {
      let apiresponce=await editdetails(editval.id,editval)
      if (apiresponce.status==200) {
        getdata()
        handleClose()
      }
    } catch (error) {
      console.log(error)
    }
  }

  const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);


  return (
    <>
      <div className="d-flex justify-content-center mt-1 ">
        <div id="imgBG">
          <h3  className='fs-3  text-success text-center mt-5' ><BsSpotify /> Spotify</h3>
          <input
            onChange={(e) =>
              setinputval({ ...inputval, image: e.target.value })
            }
            value={inputval.image}
            className="mt-3"
            placeholder="image url"
            type="text"
          />
          <input
            onChange={(e) =>
              setinputval({ ...inputval, music: e.target.value })
            }
            value={inputval.music}
            placeholder="MUSIC NAME"
            type="text"
          />
          <input
            onChange={(e) =>
              setinputval({ ...inputval, discrib: e.target.value })
            }
            value={inputval.discrib}
            placeholder="DISCRIBTION"
            type="text"
          />
          <br />

          <button onClick={addclick} className="btn">
            ADD PLAYLIST
          </button>
        </div>
      </div>

      {bikedtl.length > 0 ? (
        <div  >
          <div className="row mt-3 gap-4" >
            {bikedtl.map((each, index) => (
              <Card className="col-4 bg-dark text-light mb-2" style={{ width: "18rem" }}>
                <Card.Img
                  variant="top"
                  src={each.image}
                />

                <Card.Body key={index}>
                  <Card.Title className="text-center">{each.music}</Card.Title>
                  <Card.Text className="text-center">{each.discrib}</Card.Text>
                 
                  <div className="d-flex justify-content-center gap-2">
                    <button
                    onClick={()=>{
                      seteditval(each)
                      handleOpen()
                    }}
                      className="bg-success text-light rounded "
                      variant="primary"
                    >
                      Edit
                    </button>{" "}
                    <button
                    onClick={()=>deleteclick(each.id)}
                      className="bg-danger text-light rounded"
                      variant="primary"
                    >
                      Delete
                    </button>
                  </div>
                </Card.Body>
              </Card>
            ))}
          </div>
        </div>
      ) : (
        <h1>no data</h1>
      )}


       <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
         YAMAHA
          </Typography>
            <TextField 
            value={editval.image}
            onChange={(e)=>seteditval({...editval,image:e.target.value})}
            id="filled-basic" label="Filled" variant="filled" />
           <TextField 
           value={editval.music}
           onChange={(e)=>seteditval({...editval,music:e.target.value})}
           id="filled-basic" label="Filled" variant="filled" />
             <TextField 
              value={editval.music}
           onChange={(e)=>seteditval({...editval,music:e.target.value})}
             id="filled-basic" label="Filled" variant="filled" />

             <button onClick={editclick}> Edited</button>
        </Box>
      </Modal>
    </>
  );
};

export default Home;
