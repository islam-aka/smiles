import { POST, SEND_FRANCHISE_APPLICATION, VITE_BASE_URL } from "@/utils/constants";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { FranchiseApplication } from "./types";
import { requestFunc } from "@/utils/mainFunc";

export const postApplicationForm = createAsyncThunk<
	unknown, // Тип успешного ответа, можно заменить на `ResponseType`
	FranchiseApplication,
	{ rejectValue: string } // Тип ошибки
>(
	'franchise/postApplication',
	async (params, { rejectWithValue }) => {
		const reqParams = {
			type: POST,
			url: `${VITE_BASE_URL}${SEND_FRANCHISE_APPLICATION}`,
			body: params,

		};

		try {
			const data = await requestFunc(reqParams);
			return data;
		} catch (error) {
			// Обрабатываем ошибку, чтобы всегда возвращался string
			const errorMessage = error instanceof Error ? error.message : "Неизвестная ошибка";
			return rejectWithValue(errorMessage);
		}
	}
);
