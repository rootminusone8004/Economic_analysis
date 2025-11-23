import joblib
import pandas as pd
import numpy as np
from sklearn.preprocessing import OrdinalEncoder


def preprocessing(read_csv):
    # Read CSV
    df = pd.read_csv(read_csv)

    # Drop unexpected column
    if "Unknown: 0" in df.columns:
        df = df.drop(columns=["Unknown: 0"])

    # Drop columns with >60% missing values
    cols_to_drop = [
        col for col in df.columns if (df[col].isna().sum() > 0.6 * df.shape[0])
    ]

    df = df.drop(columns=cols_to_drop)

    # Fill missing values
    if df.isna().sum().sum() > 0:
        df = df.apply(
            lambda col: (
                col.fillna(col.mean())
                if np.issubdtype(col.dtype, np.number)
                else col.fillna(col.mode()[0])
            )
        )

    # Drop duplicate rows
    if df.duplicated().sum() > 0:
        df = df.drop_duplicates()

    # Encode label column
    if "Status" in df.columns:
        status_map = {"Developing": 0, "Developed": 1}
        df["Status"] = df["Status"].map(status_map)

    # Encode categorical features (OrdinalEncoder)
    encoder = OrdinalEncoder()
    cat_cols = df.select_dtypes(include=["object"]).columns.tolist()
    if cat_cols:
        df[cat_cols] = encoder.fit_transform(df[cat_cols])
        joblib.dump(encoder, "data/encoder.pkl")  # save encoder for later use

    # Return cleaned DataFrame
    return df


# Example usage
cleaned_df = preprocessing(r"data/economy.csv")

joblib.dump(cleaned_df, "data/cleaned_df.pkl")
