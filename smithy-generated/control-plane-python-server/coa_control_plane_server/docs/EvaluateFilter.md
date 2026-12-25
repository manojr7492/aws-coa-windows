# EvaluateFilter

One query-time filter (Cube's idiom): `dimension operator values`.  `equals` with several values means any of them (IN), `notEquals` none of them (NOT IN), and `gt`, `gte`, `lt` and `lte` take exactly one value. `notEquals` never matches a member that has no value for the field. The list holds 1 to 50 values, counted as submitted: `[5, 5]` is two values, and 51 copies of one value are refused. The checks run in this order on every layer, each step across all of a call's filters before the next, by one shared validator: 1. shape (an empty list, a non-list, a nested list, a null value, an operator that is a list or an object:    `invalid_shape`); 2. field (an undeclared or non-filterable dimension: `undeclared_filter`, whatever the value); 3. operator (a non-string: `invalid_type`; any other string: `not_in_enum`; a comparison with other than    one value: `invalid_shape`; more than 50 values: `unsupported_composition`), each of the three across all    filters before the next; 4. each value's type against the field's datatype, with no coercion (`\"5\"` is not 5, `2.0` is no integer,    booleans take only JSON true and false, NaN and infinities are refused, a date or time must parse as its    field's type, a decimal takes at most the field's declared scale: `invalid_type`); 5. the field's `allowedValues`, when it declares them (`not_in_enum`); numbers compare by value, as exact    decimals, so `100.00` is the allowed `100`. So a later filter's undeclared dimension is refused before an earlier filter's value type, and a filter-only read whose dimension is undeclared is `undeclared_filter`. The request's shape, its metric and entity, and its segments are checked before any filter, and a field is filterable only when declared so, entity dimension or not. The legacy form `field op value` (op exactly `eq`..`lte`, case-sensitive) is still accepted as one value; a filter that mixes the two forms is `invalid_shape`, and an unknown member `undeclared_field`. Filters are AND-ed outside the segment group; OR across fields is not served. A count or members read may name no segment when a filter is on the entity's own dimensions; with neither segments nor filters it is `unsupported_composition`.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**dimension** | **str** | Field reference, &#x60;dataset.field&#x60;; it must be declared filterable and, when the metric lists &#x60;allowedFilters&#x60;, be in that list (otherwise &#x60;undeclared_filter&#x60;). | [optional] 
**operator** | [**EvaluateFilterOperator**](EvaluateFilterOperator.md) |  | [optional] 
**values** | **List[object]** | 1 to 50 strings, numbers or booleans, each of the field&#39;s declared type with no conversion. Dates and times are text in ISO 8601&#39;s extended form: a &#x60;date&#x60; field takes &#x60;YYYY-MM-DD&#x60;; a &#x60;dateTime&#x60; field an RFC 3339 date-time with NO offset (its stored local time, e.g. &#x60;2026-04-01T10:00:00&#x60;); a &#x60;dateTimeStamp&#x60; field one WITH an offset (&#x60;Z&#x60; or &#x60;+hh:mm&#x60;). Anything else is &#x60;invalid_type&#x60;. | [optional] 
**var_field** | **str** | Legacy form: the field reference, &#x60;dataset.field&#x60;. | [optional] 
**op** | [**EvaluateFilterOp**](EvaluateFilterOp.md) |  | [optional] 
**value** | **object** | Legacy form: a single string or number. | [optional] 

## Example

```python
from coa_control_plane_server.models.evaluate_filter import EvaluateFilter

# TODO update the JSON string below
json = "{}"
# create an instance of EvaluateFilter from a JSON string
evaluate_filter_instance = EvaluateFilter.from_json(json)
# print the JSON string representation of the object
print(EvaluateFilter.to_json())

# convert the object into a dict
evaluate_filter_dict = evaluate_filter_instance.to_dict()
# create an instance of EvaluateFilter from a dict
evaluate_filter_from_dict = EvaluateFilter.from_dict(evaluate_filter_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


