<script>
    import logo from '$lib/assets/logo.svg';
</script>

<nav>
    <img src={logo} alt="chef hat">
    <h1>HomeChef</h1> 
</nav>

<style>
    nav {
        background-color: #ebebed;
        display: flex;
        justify-content: center;
        align-items: center;
        gap: .5rem;
        border-radius: 1rem 1rem 0 0;
        max-width: 1500px;
        margin: auto;
    }

    h1 {
        font-size: 1rem;
        color: #212121;
    }

    img {
        width: 1.3rem;
    }
</style>