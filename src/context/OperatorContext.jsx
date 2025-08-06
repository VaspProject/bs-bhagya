import { createContext, useContext, useState, useEffect } from "react";
import { getData } from "../config/api/utilities";

const formatItems = (rows) => {
    if (!Array.isArray(rows) || rows.length === 0) {
        console.error("Invalid rows data");
        return [];
    }

    let keyNames = rows.shift();
    return rows.map((row) => {
        if (row.length !== keyNames.length) {
            console.error("Row length does not match key names length");
            return {};
        }
        return keyNames.reduce((obj, key, index) => {
            obj[key] = row[index];
            return obj;
        }, {});
    });
};

const OperatorContext = createContext();
export const useOperator = () => {
    return useContext(OperatorContext);
}

export const OperatorProvider = ({ children }) => {
    const [operators, setOperators] = useState([]);

    const refreshData = async () => {
        try {
            const response = await getData(`operators`);
            const formattedData = formatItems(response.result);
            const dbRequest = indexedDB.open('OperatorsDB', 2);

            dbRequest.onupgradeneeded = (event) => {
                const db = event.target.result;
                if (!db.objectStoreNames.contains('operators')) {
                    db.createObjectStore('operators', { keyPath: 'id' });
                }
            };

            dbRequest.onsuccess = (event) => {
                const db = event.target.result;
                const transaction = db.transaction('operators', 'readwrite');
                const store = transaction.objectStore('operators');
                store.clear();
                formattedData.forEach(operator => {
                    store.put(operator);
                });
                setOperators(formattedData);
            };

            dbRequest.onerror = (event) => {
                console.error("Error opening IndexedDB:", event.target.error);
            };
        } catch (error) {
            console.error("Error fetching operators:", error);
        }
    };

    const loadOperators = () => {
        const dbRequest = indexedDB.open('OperatorsDB', 2); // Increment version number

        dbRequest.onupgradeneeded = (event) => {
            const db = event.target.result;
            if (!db.objectStoreNames.contains('operators')) {
                db.createObjectStore('operators', { keyPath: 'id' });
            }
        };

        dbRequest.onsuccess = (event) => {
            const db = event.target.result;
            const transaction = db.transaction('operators', 'readonly');
            const store = transaction.objectStore('operators');
            const request = store.getAll();

            request.onsuccess = (event) => {
                const operators = event.target.result;
                if (operators.length > 0) {
                    setOperators(operators);
                } else {
                    refreshData();
                }
            };

            request.onerror = (event) => {
                console.error("Error loading operators from IndexedDB:", event.target.error);
            };
        };

        dbRequest.onerror = (event) => {
            console.error("Error opening IndexedDB:", event.target.error);
        };
    };

    const getOperator = (id) => {
        return operators.length ? operators.find(operator => operator.id === id) : null;
    }

    useEffect(() => {
        loadOperators();
    }, []);

    return (
        <OperatorContext.Provider value={{ operators, getOperator, refreshData, useOperator }}>
            {children}
        </OperatorContext.Provider>
    )
}