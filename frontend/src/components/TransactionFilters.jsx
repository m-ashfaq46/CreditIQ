function TransactionFilters({
                                searchTerm,
                                setSearchTerm,
                                selectedCard,
                                setSelectedCard,
                                selectedType,
                                setSelectedType,
                                selectedCategory,
                                setSelectedCategory,
                                cards,
                                categories,
                            }) {
    return (
        <div className="transaction-filters">
            <div className="filter-field search-field">
                <label htmlFor="transaction-search">
                    Search
                </label>

                <input
                    id="transaction-search"
                    type="text"
                    placeholder="Search merchant..."
                    value={searchTerm}
                    onChange={(event) =>
                        setSearchTerm(event.target.value)
                    }
                />
            </div>

            <div className="filter-field">
                <label htmlFor="transaction-card-filter">
                    Card
                </label>

                <select
                    id="transaction-card-filter"
                    value={selectedCard}
                    onChange={(event) =>
                        setSelectedCard(event.target.value)
                    }
                >
                    <option value="ALL">All Cards</option>

                    {cards.map((card) => (
                        <option
                            key={card.cardId}
                            value={card.cardId}
                        >
                            {card.cardName}
                        </option>
                    ))}
                </select>
            </div>

            <div className="filter-field">
                <label htmlFor="transaction-type-filter">
                    Type
                </label>

                <select
                    id="transaction-type-filter"
                    value={selectedType}
                    onChange={(event) =>
                        setSelectedType(event.target.value)
                    }
                >
                    <option value="ALL">All Types</option>
                    <option value="PURCHASE">Purchase</option>
                    <option value="REFUND">Refund</option>
                </select>
            </div>

            <div className="filter-field">
                <label htmlFor="transaction-category-filter">
                    Category
                </label>

                <select
                    id="transaction-category-filter"
                    value={selectedCategory}
                    onChange={(event) =>
                        setSelectedCategory(event.target.value)
                    }
                >
                    <option value="ALL">All Categories</option>

                    {categories.map((category) => (
                        <option
                            key={category}
                            value={category}
                        >
                            {category}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    )
}

export default TransactionFilters