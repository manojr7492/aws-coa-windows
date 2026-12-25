# StudioQueryCell

One cell of a result row.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** | [**StudioQueryCellType**](StudioQueryCellType.md) |  | 
**value** | **str** | The IRI, the lexical form, the blank node label or the JSON value. | 
**datatype** | **str** | Datatype IRI of a typed literal. | [optional] 
**lang** | **str** | Language tag of a literal. | [optional] 

## Example

```python
from coa_control_plane_server.models.studio_query_cell import StudioQueryCell

# TODO update the JSON string below
json = "{}"
# create an instance of StudioQueryCell from a JSON string
studio_query_cell_instance = StudioQueryCell.from_json(json)
# print the JSON string representation of the object
print(StudioQueryCell.to_json())

# convert the object into a dict
studio_query_cell_dict = studio_query_cell_instance.to_dict()
# create an instance of StudioQueryCell from a dict
studio_query_cell_from_dict = StudioQueryCell.from_dict(studio_query_cell_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


