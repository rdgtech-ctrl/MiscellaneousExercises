
const adjectives = {
    a0: 'Crazy',
    a1: 'Amazing',
    a2: 'Fire'
};

const shopNames = {
    s0: "Engine",
    s1: "Foods",
    s2: "Garments"
};
const otherWords = {
    o0: "Bros",
    o1: "Limited",
    o2: "Hub"
};

function generateBusinessNames() {
    let i = 0;
    while (i < 3) {
        let adj=adjectives["a"+i];
        let shop=shopNames["s"+i];
        let other=otherWords["o"+i];

        let businessName = adj +" "+ shop +" "+other;
        console.log(businessName);

        i++;
    }
}
generateBusinessNames();
