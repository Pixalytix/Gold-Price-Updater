const purity={

9:0.375,
14:0.585,
18:0.75

};

function calculatePrice(
data,
goldRate
){

const karat=
Number(data.karat);

const weight=
Number(data.weight_g);

const making=
Number(data.making_charge);

const misc=
Number(data.misc_charge);

const karatRate=
goldRate*purity[karat];

const subtotal=
(weight*karatRate)
+making
+misc;

const gst=
subtotal*.03;

return Math.round(
subtotal+gst
);

}

module.exports={
calculatePrice
};