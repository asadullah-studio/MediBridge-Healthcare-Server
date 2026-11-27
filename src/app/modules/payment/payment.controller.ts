import { Request, Response } from "express";
import catchAsync from "../../shared/catchAsync";
import { envConfig } from "../../config/envConfig";
import { StatusCodes } from "http-status-codes";
import Stripe from "stripe";
import { stripe } from "../../config/stripe.config";
import sendRes from "../../shared/sendRes";
import { PaymentService } from "./payment.service";

const handlerStripeWebhookEvent = catchAsync(
  async (req: Request, res: Response) => {
    const signature = req.headers["stripe-signature"] as string;
    const webhookSecret = envConfig.STRIPE_WEBHOOK_SECRET;

    if (!signature || !webhookSecret) {
      console.error("Missing Stripe signature or webhook secret");
      return res.status(StatusCodes.BAD_REQUEST).json({
        message: "Missing Stripe signature or webhook secret",
      });
    }

    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(
        req.body,
        signature,
        webhookSecret,
      );
    } catch (error) {
      console.error("Error constructing Stripe webhook event", error);
      return res.status(StatusCodes.BAD_REQUEST).json({
        message: "Error constructing Stripe webhook event",
      });
    }

    try {
      const result = await PaymentService.handlerStripeWebhookEvent(event);

      sendRes(res, {
        httpCode: StatusCodes.OK,
        success: true,
        message: result.message,
        data: result,
      });
    } catch (error) {
      console.error("Error handling Stripe webhook event", error);
      sendRes(res, {
        httpCode: StatusCodes.INTERNAL_SERVER_ERROR,
        success: false,
        message: "Error handling Stripe webhook event",
        data: error,
      });
    }
  },
);


export const paymentController = {
  handlerStripeWebhookEvent,
};