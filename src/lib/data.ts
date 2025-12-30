import { delay, fromArray, fromValue, merge, pipe, share, take, toObservable, toPromise } from "wonka";

export function dataGenerator() {
  const responseObject = {
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com"
  }

  const stream = pipe(fromArray([responseObject, responseObject, responseObject]), delay(1000), share);

  const observable = toObservable(stream);
  const promise = toPromise(
    pipe(
      stream,
      take(1),
    ),
  ).then(data => {
    return toObservable(
      merge([fromValue(data), stream]),
    );
  });

  Object.assign(
    promise,
    observable,
  );

  return promise;
}