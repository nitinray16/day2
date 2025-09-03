// // 
// const element = React.createElement('h1',{id:"nitin",className:'ray',style:{backgroundColor:'blue',color:'pink',fontSize:"30px"}},'hello nitin ji');

// const root = ReactDOM.createRoot(document.getElementById('root'));

// root.render(element);





//  CDN content delevery network


//  React me render karne par previous data sab hat jata he only wo hi print hoga jo abhi abhi kara




// ********************* Div banane ke liye or uske andar multiple tag likhne ke l;iye

// 
const element = React.createElement('h1',{id:"nitin",className:'ray',style:{backgroundColor:'blue',color:'pink',fontSize:"30px"}},'hello nitin ji');
const element2 = React.createElement('h2',{id:"shubham",className:'ray',style:{backgroundColor:'blue',color:'pink',fontSize:"30px"}},"Or kese ho bhai")


const div1 = React.createElement('div',{},[element,element2])

 
const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(div1);

