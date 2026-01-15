
function nextStep(stepId,type=''){
    document.querySelectorAll('.card, .cards').forEach(el=> el.classList.add('hidden'));
    if(stepId==='step2' && type!==''){
        document.getElementById('selectedType').innerText = 'نوع الخدمة المختار: '+type;
    }
    document.getElementById(stepId).classList.remove('hidden');
}

function toggleBankFields() {
    const method = document.getElementById('payMethod').value;
    const bankFields = document.getElementById('bankFields');
    bankFields.style.display = (method==='bank' || method==='fawry') ? 'block':'none';
}

function submitPayment() {
    const method = document.getElementById('payMethod').value;
    const tx = document.getElementById('payTx').value;
    const amount = document.getElementById('payAmount').value;
    const receipt = document.getElementById('payReceipt').files[0];
    if(!tx || !amount || !receipt){
        alert('يرجى ملء جميع الحقول ورفع صورة الإشعار.');
        return;
    }
    alert(`تم إرسال إشعار الدفع بنجاح ✅\nطريقة الدفع: ${method}\nرقم العملية: ${tx}\nالمبلغ: ${amount} ج.س`);
    nextStep('step5');
}
