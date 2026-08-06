<header>
    <h1>Learn <span>new</span> recipes and bring your cooking to the <span>next level!</span></h1>
</header>

<style>
    header {
        background: url('./assets/header.jpg') no-repeat;
        aspect-ratio: 16/9;
        background-size: cover;
        background-position: 0% 50%;
        padding: 1rem 3rem;
        border-radius: 0 0 1rem 1rem;
        max-height: 550px;
        width: 100%; 
        display: flex;
        justify-content: flex-end;
        align-items: center;
        max-width: 1500px;
        margin: auto;
    }

    h1 {
        margin: 0;
        font-size: 5vw;
        text-align: end;
        max-width: 50vw;
        color: #303030; 
    }

    span {
        color: goldenrod;
    }

    @media screen and (max-width: 768px) {
        header {
            padding: 1rem;
        }
    }

    @media screen and (min-width: 1500px) {
        h1 {
            font-size: 4.5rem;
        }
    }
</style>