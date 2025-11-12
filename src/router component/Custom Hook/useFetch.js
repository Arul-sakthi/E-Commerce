import { useEffect, useState } from "react";


function useFetch(url) {
  let [Product, setProduct] = useState([]);
  let [error, setError] = useState("");
  let [loading, setLoading] = useState(true);

  useEffect(() => {
    let fetchApi = async () => {
      try {
        let response = await fetch(url);

        if (response.ok) {
          let data = await response.json();
          setProduct(data);
        } else {
          throw new Error("data not Found");
        }
        // let response=await axios.get(url)
        // setProduct(response.data)
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchApi();
  }, []);

  return{ Product, error, loading,setProduct};
}

export default useFetch;
