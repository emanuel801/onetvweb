import Navbar from "../../components/navbar/Navbar";
import Featured from "../../components/featured/Featured";
import "./home.scss";
import List from "../../components/list/List";
import { useEffect, useState } from "react";
import axios from "axios";

const Home = ({type}) => {
  const [lists, setLists] = useState([]);
  const [canales, setCanales] = useState([]);
  var lleno=0

  useEffect(() => {
    const getRandomLists = async () => {
      try {
        const res = await axios.get(
          'https://middleware.one.com.ec/channels/',
          {
            headers: {
              'Authorization':
              "Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNjY4NDA1NTk2LCJqdGkiOiI3MTRlYzE5YzFhZDA0ZjFhOTNiMWJlNTFjMjkyNDE5NiIsInVzZXJfaWQiOjIwNX0.9sm2gXt1JHfblyDfkfmif-mYaCcx4bK3m2gGlfRHL2Y"
            },
          }
        );
        
        console.log("channels");
        console.log(res.data.channels);
        console.log(res.data.categories);
        setLists(res.data.categories);
        setCanales(res.data.channels);
        
      } catch (err) {
        console.log(err);
      }

      try {
        const categoria = await axios.get(
          'https://middleware.one.com.ec/channels/categories/',
          {
            headers: {
              'Authorization':
              "Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNjYzMjE1MjU3LCJqdGkiOiI4NTc4M2RhNzRjMjM0ZDI5OTMzYzE3ZjA0M2Y1OGRhOSIsInVzZXJfaWQiOjExMn0.j_kWw0oB3nOBT_MXu_eca8LCp_Sl85y6_W37g00jD-c"
            },
          }
        );
        console.log("categorias");
        console.log(categoria.data[0].name);
        
      } catch (err) {
        console.log(err);
      }

      try {
        const categoriacanal = await axios.get(
          'https://middleware.one.com.ec/channels/?category=1',
          {
            headers: {
              'Authorization':
              "Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNjYzMjE1MjU3LCJqdGkiOiI4NTc4M2RhNzRjMjM0ZDI5OTMzYzE3ZjA0M2Y1OGRhOSIsInVzZXJfaWQiOjExMn0.j_kWw0oB3nOBT_MXu_eca8LCp_Sl85y6_W37g00jD-c"
            },
          }
        );
        console.log("categoriascanal7");
        console.log(categoriacanal.data);
        
      } catch (err) {
        console.log(err);
      }


    };
    getRandomLists();
  }, [type]);

  return (
    <div className="home">
      <Navbar />
      <Featured type={type}/>
      {
        lists.map((list)=>{
            lleno=0;
            canales.map((canal,i)=>{
              if(list.id === canal.category.id){
              lleno =1; 
              }
            }
          )
          if(lleno==1)
          {
            return <List key={list.id}  list={list} canales={canales}></List>

          }
           
          }
        )

      }
      

    </div>
  );
};

export default Home;
