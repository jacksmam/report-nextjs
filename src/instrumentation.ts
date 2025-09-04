import { Instrumentation } from "next";

export const onRequestError: Instrumentation.onRequestError = async (error) => {
  console.log(`catch error = ${error}`)
};