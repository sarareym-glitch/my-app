export default function Profile({ name, lastName, id, img, comments = [] }) {
    return (
        <div className="flex flex-col bg-cyan-300 p-2 max-w-40 rounded text-black shadow-md">
            <img className="rounded-full mb-2" src={img} alt={name} />
            <h4 className="mr-2 font-bold">{name}</h4>
            <p>{lastName}</p>
            <p>{id}</p>

            {
                comments.length > 0 ? (
                    <div className="flex flex-col w-full min-h-11 bg-white mt-2 p-1 rounded">
                        {
                            comments.map((comment, i) => (
                                <h4 key={i}>{comment}</h4>
                            ))
                        }
                    </div>
                ) : (
                    <h4 className="mt-2 italic">No hay comentarios</h4>
                )
            }
        </div>
    )
}
