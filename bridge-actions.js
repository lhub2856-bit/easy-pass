// The reads River Rail shares with other agent sites, through its action bridge.
// When another site's assistant calls this site, the bridge loads this module in a
// hidden frame on this site's origin. It imports only the timetable data, never the page.
import { TRAINS, euro } from "../timetable.js";

/**
 * Shares the public timetable with every agent site. It returns only what the public
 * page shows: trains, times, prices and boarding. No basket or purchase is shared.
 */
class BridgeActions {
  static EVERY_SITE = ["*"];

  static registerActions(actions) {
    actions.register(BridgeActions.readStateAction());
  }

  static readStateAction() {
    return {
      name: "get_rail_state",
      description: "Read today's River Rail timetable: every train with departure time, journey hours, price and whether boarding is step-free, plus the page link. Changes nothing. Call it before answering about trains.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.EVERY_SITE,
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: BridgeActions.readState,
    };
  }

  static readState() {
    return {
      trains: TRAINS.map((train) => ({
        id: train.id,
        from: train.from,
        to: train.to,
        departs: train.time,
        hours: train.hours,
        price: euro(train.price),
        boarding: train.stepFree ? "Step-free boarding" : "Has steps to board",
      })),
      page: new URL("../index.html", import.meta.url).href,
      note: "Tickets are bought on the River Rail page.",
    };
  }
}

export const registerActions = BridgeActions.registerActions;
