
let users = JSON.parse(localStorage.getItem('crud_users')) || [];
let isEditMode = false;


const userForm = document.getElementById('user-form');
const usernameInput = document.getElementById('username');
const userageInput = document.getElementById('userage');
const useremailInput = document.getElementById('useremail');
const userIndexInput = document.getElementById('user-index');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');
const formTitle = document.getElementById('form-title');
const userTableBody = document.getElementById('user-table-body');
const emptyState = document.getElementById('empty-state');
const userCountBadge = document.getElementById('user-count');
const toast = document.getElementById('toast');
const toastText = document.getElementById('toast-text');


document.addEventListener('DOMContentLoaded', () => {
    renderTable();
});

function showToast(message, type = 'success') {
    toastText.textContent = message;
    if(type === 'success') {
        toast.classList.replace('bg-red-600', 'bg-green-600');
    } else {
        toast.classList.replace('bg-green-600', 'bg-red-600');
    }
   
    toast.classList.remove('translate-y-[-150%]', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');

    
    setTimeout(() => {
        toast.classList.remove('translate-y-0', 'opacity-100');
        toast.classList.add('translate-y-[-150%]', 'opacity-0');
    }, 3000);
}


function validateForm() {
    let isValid = true;
    const nameValue = usernameInput.value.trim();
    const ageValue = userageInput.value.trim();
    const emailValue = useremailInput.value.trim();

   
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    
    if (nameValue === "") {
        showError(usernameInput, 'error-username', 'هذا الحقل مطلوب ولا يمكن تركه فارغاً.');
        isValid = false;
    } else if (nameValue.length < 3) {
        showError(usernameInput, 'error-username', 'يجب أن يتكون الاسم من 3 أحرف على الأقل.');
        isValid = false;
    } else {
        clearError(usernameInput, 'error-username');
    }

   
    if (ageValue === "") {
        showError(userageInput, 'error-userage', 'هذا الحقل مطلوب.');
        isValid = false;
    } else {
        const ageNum = parseInt(ageValue);
        if (isNaN(ageNum) || ageNum < 1 || ageNum > 120) {
            showError(userageInput, 'error-userage', 'يرجى إدخال عمر منطقي بين 1 و 120 سنة.');
            isValid = false;
        } else {
            clearError(userageInput, 'error-userage');
        }
    }

    
    if (emailValue === "") {
        showError(useremailInput, 'error-useremail', 'هذا الحقل مطلوب.');
        isValid = false;
    } else if (!emailRegex.test(emailValue)) {
        showError(useremailInput, 'error-useremail', 'صيغة البريد الإلكتروني غير صحيحة.');
        isValid = false;
    } else {
        clearError(useremailInput, 'error-useremail');
    }

    return isValid;
}


function showError(inputElement, errorId, message) {
    const errorElement = document.getElementById(errorId);
    errorElement.textContent = message;
    errorElement.classList.remove('hidden');
    inputElement.classList.remove('border-gray-300', 'focus:ring-blue-500');
    inputElement.classList.add('border-red-500', 'focus:ring-red-500', 'bg-red-50');
}


function clearError(inputElement, errorId) {
    const errorElement = document.getElementById(errorId);
    errorElement.classList.add('hidden');
    inputElement.classList.remove('border-red-500', 'focus:ring-red-500', 'bg-red-50');
    inputElement.classList.add('border-gray-300', 'focus:ring-blue-500');
}


function renderTable() {
   
    localStorage.setItem('crud_users', JSON.stringify(users));
    
    
    userCountBadge.textContent = `${users.length} مستخدمين`;

   
    if (users.length === 0) {
        userTableBody.innerHTML = '';
        emptyState.classList.remove('hidden');
        return;
    } else {
        emptyState.classList.add('hidden');
    }

  
    userTableBody.innerHTML = users.map((user, index) => `
        <tr class="hover:bg-gray-50 transition-colors">
            <td class="px-4 py-3.5 font-medium text-gray-800">${escapeHTML(user.name)}</td>
            <td class="px-4 py-3.5">${escapeHTML(user.age)} سنة</td>
            <td class="px-4 py-3.5 text-left font-mono text-xs" dir="ltr">${escapeHTML(user.email)}</td>
            <td class="px-4 py-3.5 text-center">
                <div class="flex justify-center gap-2">
                    <button onclick="editUser(${index})" class="text-blue-600 hover:text-blue-800 hover:bg-blue-50 px-2.5 py-1.5 rounded-lg font-medium transition-colors">
                        تعديل
                    </button>
                    <button onclick="deleteUser(${index})" class="text-red-600 hover:text-red-800 hover:bg-red-50 px-2.5 py-1.5 rounded-lg font-medium transition-colors">
                        حذف
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}


function escapeHTML(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}


userForm.addEventListener('submit', (e) => {
    e.preventDefault();

   
    if (!validateForm()) return;

    const name = usernameInput.value.trim();
    const age = userageInput.value.trim();
    const email = useremailInput.value.trim();

    if (isEditMode) {
      
        const index = userIndexInput.value;
        users[index] = { name, age, email };
        showToast("تم تحديث بيانات المستخدم بنجاح!");
        resetFormStatus();
    } else {
       
        users.push({ name, age, email });
        showToast("تم إضافة المستخدم الجديد بنجاح!");
    }

  
    userForm.reset();
    renderTable();
});


function editUser(index) {
    isEditMode = true;
    const user = users[index];

   
    userIndexInput.value = index;
    usernameInput.value = user.name;
    userageInput.value = user.age;
    useremailInput.value = user.email;

    
    clearError(usernameInput, 'error-username');
    clearError(userageInput, 'error-userage');
    clearError(useremailInput, 'error-useremail');

   
    formTitle.textContent = "تعديل بيانات المستخدم";
    submitBtn.textContent = "تحديث البيانات (Update)";
    submitBtn.classList.replace('bg-blue-600', 'bg-emerald-600');
    submitBtn.classList.replace('hover:bg-blue-700', 'hover:bg-emerald-700');
    cancelBtn.classList.remove('hidden');
}


function deleteUser(index) {
    const userName = users[index].name;
    const isConfirmed = confirm(`هل أنت متأكد من حذف المستخدم "${userName}" نهائياً من النظام؟`);
    
    if (isConfirmed) {
        users.splice(index, 1);
        showToast("تم حذف المستخدم بنجاح!", "danger");
        
    
        if(isEditMode && userIndexInput.value == index) {
            resetFormStatus();
            userForm.reset();
        }
        
        renderTable();
    }
}


cancelBtn.addEventListener('click', () => {
    userForm.reset();
    resetFormStatus();
});


function resetFormStatus() {
    isEditMode = false;
    formTitle.textContent = "إضافة مستخدم جديد";
    submitBtn.textContent = "إضافة المستخدم";
    submitBtn.classList.replace('bg-emerald-600', 'bg-blue-600');
    submitBtn.classList.replace('hover:bg-emerald-700', 'hover:bg-blue-700');
    cancelBtn.classList.add('hidden');
    
    clearError(usernameInput, 'error-username');
    clearError(userageInput, 'error-userage');
    clearError(useremailInput, 'error-useremail');
}
