const axios=require("axios");

async function getGoldRate(){

const response=await axios.get(
"https://api.metalpriceapi.com/v1/latest",
{
params:{
api_key:process.env.METAL_API_KEY,
base:"INR",
currencies:"XAU"
}
});

const xau=response.data.rates.XAU;

/*
Convert ounce→gram
*/

const goldRate=
(1/xau)/31.1035;

return goldRate;

}

module.exports={
getGoldRate
}