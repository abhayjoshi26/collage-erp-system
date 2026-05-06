let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;

function showSlide(index) {
    const wrapper = document.getElementById('sliderWrapper');
    if (index >= totalSlides) currentSlide = 0;
    else if (index < 0) currentSlide = totalSlides - 1;
    else currentSlide = index;
    
    wrapper.style.transform = `translateX(-${currentSlide * 100}%)`;
}

function nextSlide() { showSlide(currentSlide + 1); }
function prevSlide() { showSlide(currentSlide - 1); }

// Automatic Scroll 
setInterval(nextSlide, 3000);

        // 1. Modal Logic
        function toggleModal(type) {
            const modal = document.getElementById('modal');
            const title = document.getElementById('modal-title');
            const desc = document.getElementById('modal-desc');
            const extra = document.getElementById('extraField');

            if(type === 'login') {
                title.innerText = "Faculty Login";
                desc.innerText = "Access the staff mainframe with your credentials.";
                extra.style.display = "none";
            } else {
                title.innerText = "Admission 2026";
                desc.innerText = "Start your journey at Nalanda B.C.A Collage.";
                extra.style.display = "block";
            }

            modal.style.display = (modal.style.display === 'flex') ? 'none' : 'flex';
        }

        // 2. Dashboard View Switcher
        function switchView(view) {
            const main = document.getElementById('dashboard-view');
            const menuItems = document.querySelectorAll('.sidebar-menu li');
            
            // Update Menu Active State
            menuItems.forEach(item => item.classList.remove('active'));
            event.currentTarget.classList.add('active');

            // Complex Dynamic Template Generation (Simulates a real ERP)
            if(view === 'grades') {
                main.innerHTML = `
                    <h3>Academic Performance</h3>
                    <div style="margin-top:20px; background: var(--glass); padding: 30px; border-radius: 15px;">
                        <canvas id="gradeChart" style="width:100%; height:200px; background: rgba(99,102,241,0.05);"></canvas>
                        <p style="margin-top: 20px; text-align: center; color: var(--text-dim);">Semester 5 CGPA: 3.95 (Projected)</p>
                    </div>
                `;
            } else if(view === 'schedule') {
                main.innerHTML = `
                    <h3>Weekly Schedule</h3>
                    <div style="display:grid; grid-template-columns: repeat(5, 1fr); gap: 10px; margin-top: 20px;">
                        ${['Mon', 'Tue', 'Wed', 'Thu', 'Fri','Sat'].map(day => `
                            <div style="background: var(--glass); padding: 15px; border-radius: 8px; text-align: center;">
                                <strong>${day}</strong>
                                <div style="font-size: 0.7rem; color: var(--primary); margin-top: 10px;">9:00 AM - CS401</div>
                            </div>
                        `).join('')}
                    </div>
                `;
            } else if(view === 'finance') {
                main.innerHTML = `
                    <h3>Financial Overview</h3>
                    <div style="background: var(--glass); padding: 30px; border-radius: 15px; margin-top: 20px;">
                        <p style="color: var(--text-dim);">Total Fees Paid:</p>
                        <h2 style="margin-top: 10px;">₹1,20,000</h2>
                        <p style="margin-top: 20px; color: var(--accent);"><i class="fas fa-check"></i> No pending dues</p>
                    </div>
                `;
            } else if(view === 'Active Courses') {
                main.innerHTML = `
                    <h3>Active Courses</h3>
                    <table style="width: 100%; margin-top: 20px; border-collapse: collapse; text-align: left;">
                        <tr style="border-bottom: 1px solid var(--border); color: var(--text-dim);">
                            <th style="padding: 15px 0;">Subject Name</th>
                            <th>Code</th>
                            <th>Instructor</th>
                            <th>Status</th>
                        </tr>
                        <tr style="border-bottom: 1px solid var(--border);">
                            <td style="padding: 15px 0;">HTML5</td>
                            <td>CS-401</td>
                            <td>Prof. Samruddhi Gore</td>
                            <td><span style="color: var(--accent);">Enrolled</span></td>
                        </tr>
                        <tr>
                            <td style="padding: 15px 0;">Software Testing</td>
                            <td>PH-202</td>
                            <td>Prof. Jayashree Rathod</td>
                            <td><span style="color: var(--accent);">Enrolled</span></td>
                        </tr>
                        <tr style="border-bottom: 1px solid var(--border);">
                            <td style="padding: 15px 0;">Business Law 3</td>
                            <td>CS-401</td>
                            <td>Prof. Pravin Maske</td>
                            <td><span style="color: var(--accent);">Enrolled</span></td>
                        </tr>
                        <tr style="border-bottom: 1px solid var(--border);">
                            <td style="padding: 15px 0;">Service marketing</td>
                            <td>CS-401</td>
                            <td>Prof. Pravin Maske</td>
                            <td><span style="color: var(--accent);">Enrolled</span></td>
                        </tr>
                        <tr>
                            <td style="padding: 15px 0;">Android 9</td>
                            <td>PH-202</td>
                            <td>Prof. Jayashree Rathod</td>
                            <td><span style="color: var(--accent);">Enrolled</span></td>
                        </tr>
                    </table>
                `;
            }
        }
        // 3. Form Handling with Validation
        function handleForm(e) {
            e.preventDefault();
            const name = document.getElementById('formName').value;
            alert(`Success! Application for ${name} has been logged in our secure database. An email confirmation has been sent.`);
            toggleModal();
        }
        // 3.5 Initialize Grades Chart
        const ctx = document.getElementById('gradesChart').getContext('2d');
        const gradesChart = new Chart(ctx, {
            type: 'line',
            data: {
            labels: ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'semester 6'],
            datasets: [
            {
            label: 'Your Grades',
            data: [75, 80, 87, 78, 90],
            borderColor: 'rgb(99, 102, 241)',
            backgroundColor: 'rgba(99, 102, 241, 0.1)',
            tension: 0.1,
            fill: true
            }
        
        
        ]
    },
    options: {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: 'Grade Progress Over Time'
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100
      }
    }
  }
});

        // 4. Scroll Effects
        window.addEventListener('scroll', () => {
            const nav = document.querySelector('nav');
            if(window.scrollY > 50) {
                nav.style.padding = "10px 5%";
                nav.style.boxShadow = "0 10px 30px rgba(0,0,0,0.5)";
            } else {
                nav.style.padding = "20px 5%";
                nav.style.boxShadow = "none";
            }
        });