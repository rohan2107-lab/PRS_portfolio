// Smooth scrolling for internal links
const navLinks = document.querySelectorAll('nav a');
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute("href").slice(1);
        document.getElementById(targetId).scrollIntoView({ behavior: "smooth" });
    });
});
// for my chatbot.....
function toggleAssistantChat() {
    const chat = document.getElementById('assistantChat');
    chat.style.display = chat.style.display === 'flex' ? 'none' : 'flex';
}
function sendAssistantChat() {
    const input = document.getElementById('assistantInput');
    const log = document.getElementById('assistantLog');
    const userMsg = input.value.trim();
    if (!userMsg) return;
    log.innerHTML += `<div class="user-msg">${userMsg}</div>`;
    let botReply = "I'm sorry, I don't have enough information about that. 😅";
    if (/project|work|portfolio/i.test(userMsg)) botReply = "Priya's projects are detailed in the 'Projects' section, check them out! ✨";
    else if (/contact|email|linkedin/i.test(userMsg)) botReply = "All of Priya's contact info is available in the 'Contact Me' section. 📧";
    else if (/skills|stack/i.test(userMsg)) botReply = "Priya is proficient in Python, MERN stack, Machine Learning, and has strong soft skills. 👩‍💻";
    else if (/hello|hi/i.test(userMsg)) botReply = "Hi there! 👋 What can I help you with today?";
    else if (/priya|who/i.test(userMsg)) botReply = "Priya is a passionate B.Tech CSE student specializing in Machine Learning and Full-Stack Development. 🤖";
    else if (/experience|job/i.test(userMsg)) botReply = "You can find Priya's experience as a Tech Head and her work on the PSB Hackathon in the 'Work Experience' section. 💼";
    setTimeout(() => {
        log.innerHTML += `<div class="bot-msg">${botReply}</div>`;
        log.scrollTop = log.scrollHeight;
    }, 500);
    input.value = '';
}
// for my project.....
function openModal(project) {
    const modal = document.getElementById('modalOverlay');
    const body = document.getElementById('modalBody');
    if (project === 'finguard') {
        body.innerHTML = `
            <h3>FinGuard – Financial Literacy App</h3>
            <p>A mobile application built with React Native and Node.js to gamify financial education. It includes an integrated ML model for fraud simulation and a smart chatbot to assist users.</p>
            <ul>
                <li><strong>Tech:</strong> React Native, Node.js, Firebase, Redux, JWT, NLP, CNN</li>
                <li><a href="https://github.com/priyasinghranjan/finguard" target="_blank">GitHub Repo</a></li>
            </ul>
        `;
    } else if (project === 'pneumonia') {
        body.innerHTML = `
            <h3>Pneumonia Detection using Image Classification</h3>
            <p>A deep learning model using a Convolutional Neural Network (CNN) to detect pneumonia from chest X-ray images with a high degree of accuracy. The model was trained on a large dataset of medical images.</p>
            <ul>
                <li><strong>Tech:</strong> Python, Keras, TensorFlow, OpenCV</li>
                <li><a href="https://github.com/priyasinghranjan/pneumonia-detection" target="_blank">GitHub Repo</a></li>
            </ul>
        `;
    } else if (project === 'ums') {
        body.innerHTML = `
            <h3>University Management System (Minor Project)</h3>
            <p>A cloud-hosted University Management System designed with the MERN stack. Key features include a secure login with JWT authentication, real-time functionality, and a machine learning model for predicting student attendance.</p>
            <ul>
                <li><strong>Tech:</strong> MERN Stack, HBS, JWT, AWS</li>
                <li><a href="https://github.com/priyasinghranjan/university-management-system" target="_blank">GitHub Repo</a></li>
            </ul>
        `;
    } else if (project === 'movie-price') {
        body.innerHTML = `
            <h3>Movie Recommendation & Flight Price Prediction Systems</h3>
            <p>Developed two separate machine learning systems: one for personalized movie recommendations using collaborative filtering and another for forecasting flight prices using regression. Both models are integrated with a user-friendly GUI.</p>
            <ul>
                <li><strong>Tech:</strong> Python, Scikit-learn, Pandas, Matplotlib, GUI</li>
                <li><a href="https://github.com/priyasinghranjan/recommendation-price-prediction" target="_blank">GitHub Repo</a></li>
            </ul>
        `;
    } else if (project === 'car-price') {
        body.innerHTML = `
            <h3>Car Price Prediction Model with GUI</h3>
            <p>A machine learning model built to accurately predict the price of a used car based on various features like mileage, brand, and year. The model is integrated with a Tkinter-based GUI for real-time interaction.</p>
            <ul>
                <li><strong>Tech:</strong> Python, Tkinter, Scikit-learn</li>
                <li><a href="https://github.com/priyasinghranjan/car-price-prediction" target="_blank">GitHub Repo</a></li>
            </ul>
        `;
    } else if (project === 'sentiment') {
        body.innerHTML = `
            <h3>Sentiment Analysis using NLP</h3>
            <p>Implemented a robust sentiment classification system for tweets and reviews. The system uses various NLP techniques such as TF-IDF and Word2Vec with a Logistic Regression model to classify sentiment as positive, negative, or neutral.</p>
            <ul>
                <li><strong>Tech:</strong> Python, NLTK, Scikit-learn, NLP</li>
                <li><a href="https://github.com/priyasinghranjan/sentiment-analysis" target="_blank">GitHub Repo</a></li>
            </ul>
        `;
    } else if (project === 'eshopping') {
        body.innerHTML = `
            <h3>E-Shopping Full-Stack Web Application</h3>
            <p>A complete full-stack e-commerce web application built using the MERN stack. It features user authentication, a product management system, a functional shopping cart, and a dedicated admin panel.</p>
            <ul>
                <li><strong>Tech:</strong> MERN Stack (MongoDB, Express, React, Node.js)</li>
                <li><a href="https://github.com/priyasinghranjan/e-shopping-app" target="_blank">GitHub Repo</a></li>
            </ul>
        `;
    } else if (project === 'face-rec') {
        body.innerHTML = `
            <h3>Face Recognition System</h3>
            <p>Created a real-time face recognition system for identity verification. It uses a Convolutional Neural Network (CNN) for feature extraction and OpenCV for image processing, providing a secure method of verification.</p>
            <ul>
                <li><strong>Tech:</strong> Python, OpenCV, TensorFlow/Keras</li>
                <li><a href="https://github.com/priyasinghranjan/face-recognition" target="_blank">GitHub Repo</a></li>
            </ul>
        `;
    } else if (project === 'disease') {
        body.innerHTML = `
            <h3>Disease Diagnosis using Predictive Analytics</h3>
            <p>A health prediction system designed to assist in the early diagnosis of multiple diseases. The system uses various classification models to predict disease probability based on patient data, with the help of Streamlit for a user-friendly interface.</p>
            <ul>
                <li><strong>Tech:</strong> Python, Scikit-learn, Streamlit</li>
                <li><a href="https://github.com/priyasinghranjan/disease-diagnosis" target="_blank">GitHub Repo</a></li>
            </ul>
        `;
    }
    modal.style.display = 'flex';
}
function closeModal() {
    document.getElementById('modalOverlay').style.display = 'none';
}