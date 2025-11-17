import axios from "axios";

const httpClient = axios.create({
  // config if need
  baseURL: "https://interview.switcheo.com",
});

export default httpClient;
