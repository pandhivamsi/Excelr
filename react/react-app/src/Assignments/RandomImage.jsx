import React, { useEffect, useRef, useState } from 'react';
import { Fragment } from 'react';

const RandomImage = () => {
  let [images, setImages] = useState([]);
  let [randomImage, setRandomImage] = useState(null);
  let ref = useRef()
  let page = useRef()
    let fetchImages = async () => {
    let value = ref.current.value
    // let pageValue = page.current.value
    // per_page=${pageValue}
    let response = await fetch(
        `https://pixabay.com/api/?key=51124804-faaad9f94512ff716410ccba5&q=${value}&image_type=photo&pretty=true`
      );
      let data = await response.json();
      console.log(data.hits);
      
      setImages(data.hits); // array of image objects   
      handleClick()   
    };

//   useEffect(() => {
//     fetchImages();    
//   }, []);

// write on function for enter button
// keycode ==="keycode" write the below condition or do something
  const handleClick = () => {
    if (images.length >= 0) {
      let random = Math.floor(Math.random() * images.length);      
      setRandomImage(images[random].largeImageURL);
    }
  };

  return (
    <div>
      {/* perPage:<input type="text" ref={page}/> */}
      <input type="text" ref={ref}/>
      <button onClick={fetchImages}>Click</button>
      <br /><br />
      {/* {
        images.map((value,index)=>{
            return (
                <Fragment key={index}>
                    <img src={value.largeImageURL} height="300" width="300" />
                </Fragment>
            )
        })
      } */}
      {randomImage && <img src={randomImage}  width="300" height="300"/>}
    </div>
  );
};

export default RandomImage;
