# StructuredRow

A result row tagged with the source query that produced it.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**values** | **Dict[str, str]** |  | 
**sql_source_id** | **str** | The &#x60;id&#x60; of the &#x60;sqlSources&#x60; entry the row came from. | 

## Example

```python
from coa_data_layer_server.models.structured_row import StructuredRow

# TODO update the JSON string below
json = "{}"
# create an instance of StructuredRow from a JSON string
structured_row_instance = StructuredRow.from_json(json)
# print the JSON string representation of the object
print(StructuredRow.to_json())

# convert the object into a dict
structured_row_dict = structured_row_instance.to_dict()
# create an instance of StructuredRow from a dict
structured_row_from_dict = StructuredRow.from_dict(structured_row_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


