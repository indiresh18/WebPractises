
import soon from "./assets/soon.jpg";

function Items({ image = soon, name = "Stay tuned", addToWishlist }) {

    function handleClick() {
        console.log(`purchased: ${name}`);
    }

    return (
        <div className="items">
            <img src={image} alt={name} />
            <p>{name}</p>

            {name === "Stay tuned" ? (
                <button disabled>BUY NOW!</button>
            ) : (
                <>
                    <button onClick={handleClick}>
                        BUY NOW!
                    </button>

                    <button onClick={addToWishlist}>
                        ADD TO WISHLIST
                    </button>
                </>
            )}
        </div>
    );
}

export default Items;
