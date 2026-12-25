# EvaluateColumn

One column of a measure read's rows.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **str** | The metric&#39;s name, or the grouped dimension&#39;s &#x60;dataset.field&#x60;. | 
**role** | **str** | &#x60;dimension&#x60; or &#x60;measure&#x60;. | 
**datatype** | **str** | The cells&#39; datatype: the dimension field&#39;s governed datatype, or for the measure &#x60;decimal&#x60;, &#x60;integer&#x60;, another governed datatype for MIN and MAX, or &#x60;average&#x60; (an &#x60;{avg, sum, count}&#x60; cell). | 

## Example

```python
from coa_control_plane_server.models.evaluate_column import EvaluateColumn

# TODO update the JSON string below
json = "{}"
# create an instance of EvaluateColumn from a JSON string
evaluate_column_instance = EvaluateColumn.from_json(json)
# print the JSON string representation of the object
print(EvaluateColumn.to_json())

# convert the object into a dict
evaluate_column_dict = evaluate_column_instance.to_dict()
# create an instance of EvaluateColumn from a dict
evaluate_column_from_dict = EvaluateColumn.from_dict(evaluate_column_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


