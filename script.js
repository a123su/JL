const submitBtn = document.getElementById('submitBtn');
const resultBox = document.getElementById('resultBox');
const showName = document.getElementById('showName');
const showId = document.getElementById('showId');

submitBtn.addEventListener('click', ()=>{
    const nameVal = document.getElementById('name').value.trim();
    const idVal = document.getElementById('idnum').value.trim();
    if(!nameVal || !idVal){
        alert("请完整填写姓名和中考考号！");
        return;
    }
    // 填充信息并展示通知书
    showName.innerText = nameVal;
    showId.innerText = idVal;
    resultBox.style.display = "block";
    // 页面滚动到通知书位置
    resultBox.scrollIntoView({behavior: "smooth"});
})